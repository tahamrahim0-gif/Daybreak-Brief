# Daybreak Brief

An n8n workflow for an 8 AM email in Islamabad. It combines current weather from Open-Meteo, a clothing suggestion from Gemini, the first headline in the Hacker News RSS feed and a quote from DummyJSON.

## Email preview

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr><td width="64%" valign="top"><img src="docs/screenshots/desktop.png" alt="Desktop morning brief with weather, clothing advice, a headline and a quote"></td><td width="36%" valign="top"><img src="docs/screenshots/mobile.png" alt="The same email on a narrow phone screen"></td></tr>
</table>

These Chromium screenshots show the actual **Compose briefing** code running with sample inputs. The headline, weather and outfit advice are examples. No email was sent.

## Run the preview

Download and extract the [project ZIP](https://github.com/tahamrahim0-gif/Daybreak-Brief/archive/refs/heads/main.zip). With Node.js installed, run the following command from the project folder.

```sh
node preview.cjs
```

Open the generated `preview.html` in a browser. The script uses local fixtures, checks HTML escaping and runs without npm packages or API credentials.

## Set up the automation

1. Import [daybreak.json](daybreak.json) into n8n. The schedule is inactive and both Gmail nodes are disabled.
2. Connect your Gemini credential to **Outfit advice**. Select a model available to your account. The formatter expects the full response with **Simplify** off.
3. With both Gmail nodes still disabled, run the workflow manually. Check the subject and HTML in **Compose briefing**.
4. Connect Gmail to **Inbox A**, replace its example address and enable the node. Configure **Inbox B** only if you want a separate second delivery.
5. Check the recipients before activating the workflow. **Every morning** is set for 08:00 in the Asia/Karachi time zone.

To change cities, update the coordinates in **Islamabad weather**, the location in **Outfit advice** and the city in **Compose briefing**. Adjust the workflow time zone if needed.

Keep your configured export private. It can contain recipient addresses and credential references.
