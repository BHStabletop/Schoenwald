# Instagram-Token erneuern (alle BHS-Markenseiten)

Die Instagram-Feeds auf **Heart&Soul, Playground, Schönwald und Bauscher** nutzen **dasselbe**
Meta-Langzeit-Token. Es läuft **alle ~60 Tage ab**. Danach zeigen alle vier Feeds nichts mehr an,
bis ein neues Token hinterlegt ist.

- **Aktuelles Token läuft ab:** **31. Januar 2027**
- **Betrifft:** `IG_ACCESS_TOKEN` – lokal in `.dev.vars` **und** als Cloudflare-Pages-Secret in **allen vier** Projekten
- **Nicht betroffen:** `IG_BUSINESS_ID` = `17841409063465302` (bleibt gleich)

## Nützliche Fixwerte

| Wert | Inhalt |
|---|---|
| Meta App | „Heart&Soul Integration" |
| App ID | `1730791041513007` |
| App Secret | Meta-Dashboard → App-Einstellungen → **Grundlegendes** → „App-Geheimnis anzeigen" |
| IG Business ID | `17841409063465302` (Account `bhs.tabletop`) |
| Benötigte Scopes | `instagram_basic`, `pages_show_list`, `business_management` |

| Seite | Cloudflare-Projekt | Live-URL | Hashtag-Filter |
|---|---|---|---|
| Heart&Soul | `heartandsoul` | https://heartandsoul-90u.pages.dev | `#MyHeartAndSoulMoment` |
| Playground | `playground` | https://playground-2eu.pages.dev | `#MyPlaygroundMoment` |
| Schönwald | `schoenwald` | https://schoenwald.pages.dev | `#MySchönwaldMoment` |
| Bauscher | `bauscher` | https://bauscher.pages.dev | `#MyBauscherMoment` |

---

## Schritt 1 – Kurzlebiges Token erzeugen (Graph API Explorer)

1. Öffne https://developers.facebook.com/tools/explorer/
2. Oben rechts bei **Meta App** → „Heart&Soul Integration" auswählen.
3. Bei **Permissions** diese drei hinzufügen: `instagram_basic`, `pages_show_list`, `business_management`.
4. **„Generate Access Token"** klicken und den Zugriff bestätigen.
5. Das angezeigte Token kopieren (gilt nur ~1–2 Stunden – im nächsten Schritt verlängern).

## Schritt 2 – In Langzeit-Token (60 Tage) umwandeln

Im Terminal ausführen und `APP_SECRET` + `KURZ_TOKEN` ersetzen:

```bash
curl -s "https://graph.facebook.com/v21.0/oauth/access_token?grant_type=fb_exchange_token&client_id=1730791041513007&client_secret=APP_SECRET&fb_exchange_token=KURZ_TOKEN"
```

Antwort enthält `"access_token": "..."` → **das** ist das neue Langzeit-Token.

## Schritt 3 – Prüfen, dass es gültig ist

`NEU_TOKEN` einsetzen:

```bash
curl -s "https://graph.facebook.com/v21.0/debug_token?input_token=NEU_TOKEN&access_token=NEU_TOKEN" | python3 -m json.tool
```

Erwartung: `"is_valid": true`, Scopes enthalten `instagram_basic`, und `expires_at` liegt ~60 Tage in der Zukunft.

## Schritt 4 – Token in allen vier Projekten aktualisieren

**a) Lokal** – in `.dev.vars` jedes Projektordners (`HeartandSoul`, `playground`, `schoenwald`, `bauscher`)
die Zeile `IG_ACCESS_TOKEN=...` durch das neue Token ersetzen.

**b) Produktion (Cloudflare)** – einmal ausführen, Token einfügen, Enter. Setzt das Secret in allen vier Projekten:

```bash
cd ~/Library/Mobile\ Documents/com~apple~CloudDocs/Claude/HeartandSoul && printf 'Neues Token einfügen und Enter: ' && read TOKEN && for p in heartandsoul playground schoenwald bauscher; do printf '%s' "$TOKEN" | npx --yes wrangler@4 pages secret put IG_ACCESS_TOKEN --project-name $p; done
```

## Schritt 5 – Neu deployen, damit das neue Secret greift

Pages-Secrets gelten erst für neue Deployments. In jedem der vier Projektordner einen leeren Commit pushen:

```bash
cd ~/Library/Mobile\ Documents/com~apple~CloudDocs/Claude && for d in HeartandSoul playground schoenwald bauscher; do (cd $d && git commit --allow-empty -m "Rotate Instagram token" && git push origin main); done
```

… oder im Cloudflare-Dashboard je Projekt beim letzten Deployment **„Retry deployment"** klicken.

## Schritt 6 – Live prüfen

```bash
for u in heartandsoul-90u playground-2eu schoenwald bauscher; do printf '%-18s' $u; curl -s "https://$u.pages.dev/api/instagram" | python3 -c "import sys,json;d=json.load(sys.stdin);print('Fehler:',d.get('error'),'| Posts:',len(d.get('posts',[])))"; done
```

Erwartung: überall `Fehler: None` und eine Beitragszahl > 0.

---

**Tipp:** Nächstes Ablaufdatum notieren (~60 Tage nach dem Erneuern), hier oben eintragen und eine Erinnerung setzen.
Das Token niemals ins Git committen – `.dev.vars` ist bereits in `.gitignore`.
