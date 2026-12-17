import base64,pathlib,sys
src=pathlib.Path('src')
css=(src/'style.css').read_text()
body=(src/'body.html').read_text()
body=body.replace('{{CASES}}',(src/'cases.html').read_text()).replace('{{TOOLS}}',(src/'tools.html').read_text())
body=body.replace('{{BIKE_SIDE}}',(src/'bike_side.svg').read_text())
body=body.replace('{{BIKE_REAR}}',(src/'bike_rear.svg').read_text())
js=''.join((src/f).read_text() for f in ['a1_core.js','a2_sound.js','a3_land.js','a4_hero.js','a5_nav.js','a6_journey.js','a7_cases.js','a8_skills.js','a9_init.js'])
js="(function(){'use strict';\n"+js+"\n})();\n"
pdfp=pathlib.Path('resume.pdf') if pathlib.Path('resume.pdf').exists() else pathlib.Path('/mnt/project/files/Yogesh Sharma - UXD - Novartis.pdf')
pdf=base64.b64encode(pdfp.read_bytes()).decode()
body=body.replace('{{RESUME_HREF}}','data:application/pdf;base64,'+pdf)
html=f'''<!DOCTYPE html>
<html lang="en" dir="ltr" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0A0908">
<script>document.documentElement.className="js";</script>
<meta name="description" content="Yogesh Sharma, UX designer at Novartis in Hyderabad. Skills and tools, four case studies and a motorcycle ride from Indore to Novartis.">
<title>Yogesh Sharma · UX Designer · Portfolio</title>
<style>
{css}
</style>
</head>
<body>
{body}
<script>
{js}
</script>
</body>
</html>
'''
pathlib.Path('beyond_the_interface.html').write_text(html)
pathlib.Path('src/_all.js').write_text(js)
print(len(html))
