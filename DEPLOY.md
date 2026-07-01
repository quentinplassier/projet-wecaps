# Déployer WeCap's sur une VM externe

App **Next.js 16 / React 19**. Aucune base de données, aucune variable d'environnement
requise (réservation & paiement simulés côté client). Il faut juste **Node.js ≥ 18.18
(recommandé 20 ou 22)** sur la VM, ou **Docker**.

Le site écoute sur le **port 3000**. Mets un reverse-proxy (Nginx) devant pour le
domaine + HTTPS.

---

## Option A — Docker (le plus simple et portable) ✅ recommandé

Pré-requis : Docker installé sur la VM.

```bash
# transférer les sources sur la VM (voir « Transférer » plus bas), puis :
cd site-wecaps
docker compose up -d --build      # build + lance en arrière-plan
# → http://IP_DE_LA_VM:3000
```

Commandes utiles :
```bash
docker compose logs -f            # voir les logs
docker compose restart            # redémarrer
docker compose down               # arrêter
```

Sans compose :
```bash
docker build -t wecaps .
docker run -d --name wecaps --restart unless-stopped -p 3000:3000 wecaps
```

---

## Option B — Node directement (sans Docker)

```bash
cd site-wecaps
npm ci                            # installe les dépendances (lockfile)
npm run build                     # compile la prod
npm run start -- -p 3000          # lance le serveur
```

Pour le garder en ligne (redémarrage auto), **pm2** :
```bash
npm i -g pm2
pm2 start "npm run start -- -p 3000" --name wecaps
pm2 save && pm2 startup           # relance au reboot de la VM
```

### Variante « standalone » (artefact minimal, sans node_modules au runtime)
`next.config.ts` active déjà `output: "standalone"`. Après `npm run build` :
```bash
# le serveur autonome est dans .next/standalone
cp -r .next/standalone /var/www/wecaps
cp -r .next/static     /var/www/wecaps/.next/static
cp -r public           /var/www/wecaps/public
cd /var/www/wecaps && node server.js          # écoute sur $PORT (def. 3000)
```
Démarrage au boot via systemd : voir `deploy/wecaps.service`.

---

## Reverse-proxy + HTTPS (Nginx)

Exemple prêt à l'emploi : `deploy/nginx.conf` (remplace `wecaps.fr` par ton domaine).
```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/wecaps
sudo ln -s /etc/nginx/sites-available/wecaps /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d wecaps.fr -d www.wecaps.fr   # HTTPS gratuit (Let's Encrypt)
```

---

## Transférer les sources sur la VM

Depuis l'archive fournie (`site-wecaps-export.tar.gz`, ~6 Mo) :
```bash
scp site-wecaps-export.tar.gz utilisateur@IP_DE_LA_VM:~/
ssh utilisateur@IP_DE_LA_VM
tar -xzf site-wecaps-export.tar.gz && cd site-wecaps
```

Ou par Git :
```bash
# en local
git init && git add -A && git commit -m "WeCap's site"
git remote add origin <url-du-repo> && git push -u origin main
# sur la VM
git clone <url-du-repo> site-wecaps && cd site-wecaps
```
`node_modules`, `.next`, `.assets-higgs` sont déjà ignorés (voir `.gitignore`).

---

## Notes

- **SEO** : le `metadataBase` / `canonical` pointent vers `https://www.wecaps.fr`
  (dans `lib/site.ts`). Mets-le à jour avec le domaine réel avant mise en ligne.
- **Mémoire / ressources** : ~150 Mo de RAM au repos, build ~1 vCPU. Une petite VM
  (1 vCPU / 1 Go) suffit largement.
- **Pare-feu** : ouvre 80/443 (Nginx). Le 3000 peut rester interne (proxy only).
