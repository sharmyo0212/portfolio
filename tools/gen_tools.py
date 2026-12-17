import pathlib
src=pathlib.Path(__file__).resolve().parent.parent/'src'
def mono(bg,fg,t):
    return f'<rect width="24" height="24" rx="5.5" fill="{bg}"/><text x="12" y="16.2" text-anchor="middle" fill="{fg}" font-family="Segoe UI,Arial,sans-serif" font-size="10.5" font-weight="700">{t}</text>'
FIG='<path d="M12 1.5H8.5a3.5 3.5 0 0 0 0 7H12z" fill="#F24E1E"/><path d="M12 1.5h3.5a3.5 3.5 0 0 1 0 7H12z" fill="#FF7262"/><path d="M12 8.5H8.5a3.5 3.5 0 0 0 0 7H12z" fill="#A259FF"/><circle cx="15.5" cy="12" r="3.5" fill="#1ABCFE"/><path d="M12 15.5H8.5a3.5 3.5 0 1 0 3.5 3.5z" fill="#0ACF83"/>'
I={
'Figma':FIG,
'Figma Make':'<g transform="translate(-2.2 1.6) scale(.86)">'+FIG+'</g><path d="M19 1.5l1.1 2.6 2.6 1.1-2.6 1.1L19 8.9l-1.1-2.6-2.6-1.1 2.6-1.1z" fill="#F2C66D"/>',
'FigJam':'<rect x="2" y="2" width="20" height="20" rx="5.5" fill="#FFC943"/><path d="M6.5 15.5c2.5-5 5-7 6.5-5s-1 5 1 5.5 3-3.5 3.5-6" fill="none" stroke="#A259FF" stroke-width="2.2" stroke-linecap="round"/><circle cx="16.5" cy="7" r="2" fill="#0ACF83"/>',
'Adobe XD':mono('#470137','#FF61F6','Xd'),
'Miro':'<rect width="24" height="24" rx="5.5" fill="#FFD02F"/><path d="M8.6 5.5h2.6l-2 3.6 3.6 9.4H10l-3-8zM12.9 5.5h2.6l-1.9 3.4 3.6 9.6h-2.8l-3.1-8.4zM17.1 5.5h2.5l-1.7 3.2 1.4 9.8h-2.6l-1.2-8.6z" fill="#050038"/>',
'PowerPoint':'<rect x="7" y="3" width="15" height="18" rx="2.5" fill="#ED6C47"/><path d="M14.5 3h5a2.5 2.5 0 0 1 2.5 2.5V12h-7.5z" fill="#FF8F6B"/><rect x="2" y="6.5" width="12" height="11" rx="2" fill="#C43E1C"/><path d="M5.6 15V9h2.7a1.9 1.9 0 0 1 0 3.8H7.1V15z M7.1 10.3v1.2h1a.6.6 0 0 0 0-1.2z" fill="#fff" fill-rule="evenodd"/>',
'Microsoft Copilot':'<defs><linearGradient id="cpA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2D7CF6"/><stop offset="1" stop-color="#7A3FF2"/></linearGradient><linearGradient id="cpB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0496A"/><stop offset="1" stop-color="#F9A23C"/></linearGradient></defs><path d="M9 3h5.2c1.3 0 2.2.8 2.6 2L12 19.6c-.4 1-1.3 1.6-2.4 1.6H5.2c-1.5 0-2.4-1.4-1.9-2.8L7 5.2C7.4 3.9 8 3 9 3z" fill="url(#cpA)"/><path d="M14.4 21h-5.1c-1.2 0-2.1-.8-2.5-2L11.8 4.4c.3-1 1.2-1.6 2.3-1.6h4.6c1.5 0 2.4 1.4 1.9 2.8L17 18.8c-.4 1.3-1.4 2.2-2.6 2.2z" fill="url(#cpB)" opacity=".92"/>',
'Claude':'<rect width="24" height="24" rx="5.5" fill="#2a1d16"/>'+''.join(f'<path d="M12 12L{12+r*__import__("math").cos(a):.2f} {12+r*__import__("math").sin(a):.2f}" stroke="#D97757" stroke-width="2.3" stroke-linecap="round"/>' for a,r in [(i*0.5236+0.2,(8.4 if i%2 else 6.6)) for i in range(12)]),
'ChatGPT':'<rect width="24" height="24" rx="5.5" fill="#10A37F"/><g fill="none" stroke="#fff" stroke-width="1.7"><ellipse cx="12" cy="12" rx="7.2" ry="3.4"/><ellipse cx="12" cy="12" rx="7.2" ry="3.4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="7.2" ry="3.4" transform="rotate(120 12 12)"/></g>',
'Photoshop':mono('#001E36','#31A8FF','Ps'),
'Illustrator':mono('#330000','#FF9A00','Ai'),
'InDesign':mono('#49021F','#FF3366','Id'),
'Lightroom':mono('#001E36','#31A8FF','Lr'),
'After Effects':mono('#00005B','#9999FF','Ae'),
'Premiere Pro':mono('#00005B','#9999FF','Pr'),
'Audition':mono('#00005B','#00E4BB','Au'),
'Character Animator':mono('#00005B','#9999FF','Ch'),
'Jira':'<defs><linearGradient id="jrA" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2684FF"/><stop offset="1" stop-color="#0052CC"/></linearGradient></defs><path d="M21.5 2.5H12a4.3 4.3 0 0 0 4.3 4.3h1.8v1.7a4.3 4.3 0 0 0 4.3 4.3V3.4a.9.9 0 0 0-.9-.9z" fill="#2684FF"/><path d="M16.8 7.2H7.3a4.3 4.3 0 0 0 4.3 4.3h1.8v1.7a4.3 4.3 0 0 0 4.3 4.3V8.1a.9.9 0 0 0-.9-.9z" fill="url(#jrA)"/><path d="M12.1 11.9H2.6a4.3 4.3 0 0 0 4.3 4.3h1.8v1.7A4.3 4.3 0 0 0 13 22.2v-9.4a.9.9 0 0 0-.9-.9z" fill="url(#jrA)"/>',
'Confluence':'<path d="M2.8 17.2c-.3.4-.6 1-.8 1.3-.2.4-.1.9.3 1.1l4 2.5c.4.2.9.1 1.1-.3.2-.3.5-.8.8-1.4 2.2-3.6 4.4-3.2 8.4-1.3l4 1.9c.4.2.9 0 1.1-.4l1.9-4.3c.2-.4 0-.9-.4-1.1-.8-.4-2.5-1.2-4-1.9-5.5-2.7-10.2-2.5-16.4 3.9z" fill="#2684FF"/><path d="M21.2 6.8c.3-.4.6-1 .8-1.3.2-.4.1-.9-.3-1.1l-4-2.5c-.4-.2-.9-.1-1.1.3-.2.3-.5.8-.8 1.4-2.2 3.6-4.4 3.2-8.4 1.3l-4-1.9c-.4-.2-.9 0-1.1.4L.4 7.7c-.2.4 0 .9.4 1.1.8.4 2.5 1.2 4 1.9 5.5 2.7 10.2 2.5 16.4-3.9z" fill="#0052CC"/>',
'Power BI':'<rect x="14.5" y="2" width="6" height="20" rx="1.6" fill="#E8B10C"/><rect x="9" y="7" width="6" height="15" rx="1.6" fill="#F2C811"/><rect x="3.5" y="12" width="6" height="10" rx="1.6" fill="#FFE27A"/>',
'Power Apps':'<path d="M12 1.5 22.5 12 12 22.5 1.5 12z" fill="#742774"/><path d="M12 6.5 17.5 12 12 17.5 6.5 12z" fill="#B146C2"/><path d="M12 9.5 14.5 12 12 14.5 9.5 12z" fill="#E7A9F0"/>',
'SharePoint':'<circle cx="11" cy="8" r="6.5" fill="#036C70"/><circle cx="16.5" cy="13.5" r="5" fill="#1A9BA1"/><circle cx="11.5" cy="18.5" r="4" fill="#37C6D0"/><rect x="1.5" y="7" width="11" height="11" rx="2" fill="#03787C"/><path d="M9.6 9.4c-.5-.4-1.2-.6-1.9-.6-1.2 0-2.1.7-2.1 1.7 0 1.9 3.1 1.5 3.1 2.6 0 .4-.4.7-1 .7-.7 0-1.3-.3-1.8-.7v1.4c.5.3 1.1.5 1.8.5 1.4 0 2.3-.7 2.3-1.8 0-2-3.1-1.6-3.1-2.6 0-.4.4-.7.9-.7.6 0 1.1.2 1.6.5z" fill="#fff"/>',
'Marketing Cloud Intelligence':'<path d="M6.5 19a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.3-1.4A5.2 5.2 0 1 1 18 19z" fill="#00A1E0"/><path d="M8.5 16v-2.5M11.5 16v-5M14.5 16v-3.5M17.5 16v-6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
}
G=[('Design',['Figma','Figma Make','FigJam','Adobe XD','Miro','PowerPoint']),
   ('AI',['Microsoft Copilot','Claude','ChatGPT']),
   ('Visual &amp; motion',['Photoshop','Illustrator','InDesign','Lightroom','After Effects','Premiere Pro','Audition','Character Animator']),
   ('Delivery &amp; data',['Jira','Confluence','Power BI','Power Apps','SharePoint','Marketing Cloud Intelligence'])]
out=[]
k=0
for g,items in G:
    out.append(f'<div class="tg"><h4>{g} <small>{len(items)}</small></h4><ul>')
    for n in items:
        out.append(f'<li style="--i:{k}"><span class="ti"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{I[n]}</svg></span><span class="tn">{n}</span></li>');k+=1
    out.append('</ul></div>')
(src/'tools.html').write_text('\n'.join(out)+'\n')
print(k,'tools')
