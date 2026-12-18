# IPL Live Hub: Cloudflare Pages par daalne ke steps

Key na ho tab bhi website khulti hai aur demo match dikhati hai.

## Folder mein kya hai
- `index.html`: poori website
- `functions/api/scores.js`: chhota program jo cricket company se score laata hai aur aapki key chhupa kar rakhta hai

## Step 1: API key lena
1. cricketdata.org (CricAPI) par free account banao.
2. Dashboard se apni API key copy karo.
3. Plan ki limit wahin dekh lena. Website har 60 second mein ek baar score maangti hai.

## Step 2: Code GitHub par daalna
1. github.com par free account banao aur "New repository" se ek naya repository banao (naam: ipl-live-hub).
2. "uploading an existing file" par click karo.
3. Is folder ke andar ki sab cheezein (`index.html` aur `functions` folder) khinch kar daal do aur "Commit changes" dabao.

## Step 3: Cloudflare Pages par website banana
1. dash.cloudflare.com par free account banao.
2. "Workers & Pages" mein jao, "Create" dabao, phir "Pages" aur "Connect to Git" chuno.
3. GitHub se jodo aur ipl-live-hub repository chuno.
4. Build command khali chhodo. Build output directory mein `/` likho (agar wo na le to `.` likho).
5. "Save and Deploy" dabao. Thodi der mein aapko ek link milega, wahi aapki website hai.

## Step 4: Key lagana
1. Cloudflare mein apna Pages project kholo, "Settings" mein "Variables and Secrets" par jao.
2. Naya variable jodo. Naam: `CRICKET_API_KEY`. Value: aapki key. Type mein "Secret" chuno.
3. Dobara deploy karo (Deployments mein "Retry deployment" ya GitHub mein koi chhota badlav push karo).

Cloudflare ki screen ke naam thode alag dikhein to ghabrana nahi, wahi options dhoondh lena.

## Computer se seedha daalna (GitHub ke bina)
Computer par Node.js ho to is folder mein ye chalao:
`npx wrangler pages deploy . --project-name ipl-live-hub`

## Kya live hoga
- IPL ka match chalte waqt scoreboard asli score dikhayega.
- Match na ho ya key na lagi ho, to demo match dikhta rahega.
- Points table, squads aur fixtures abhi sample hain.

## Zaroori baat
Key ko kabhi `index.html` mein mat likhna. Wo sirf Cloudflare ke Secret mein rahe.
