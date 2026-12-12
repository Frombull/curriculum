import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

// Prévia do link (Discord, WhatsApp, LinkedIn): imita o tema claro do site.
const TEXT = {
  pt: {
    file: 'curriculum.md',
    role: 'Desenvolvedor Full-Stack',
    subtitle: 'Engenheiro de Software · Técnico em Telecomunicações',
    menu: ['Arquivo', 'Idioma', 'Tema'],
    start: 'Iniciar',
    status: 'Currículo',
  },
  en: {
    file: 'curriculum.md',
    role: 'Full-Stack Developer',
    subtitle: 'Software Engineer · Telecommunications Technician',
    menu: ['File', 'Language', 'Theme'],
    start: 'Start',
    status: 'Resume',
  },
};

const TABS = [
  { name: 'curriculum.md', color: '#000080' },
  { name: 'experience.md', color: '#008000' },
  { name: 'projects.md', color: '#800080' },
  { name: 'skills.md', color: '#cc6600' },
];

const TAGS = ['TypeScript', 'React', 'Node.js', '.NET', 'AWS'];

const FACE = '#c0c0c0';

// Relevo 3D do Win98; o Satori não aceita a sombra interna dupla do CSS do site.
const outset = {
  backgroundColor: FACE,
  borderTop: '3px solid #ffffff',
  borderLeft: '3px solid #ffffff',
  borderRight: '3px solid #0a0a0a',
  borderBottom: '3px solid #0a0a0a',
};

const inset = {
  borderTop: '3px solid #808080',
  borderLeft: '3px solid #808080',
  borderRight: '3px solid #ffffff',
  borderBottom: '3px solid #ffffff',
};

export async function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get('lang') === 'en' ? 'en' : 'pt';
  const text = TEXT[lang];

  const [regular, bold, photo] = await Promise.all([
    readFile(join(process.cwd(), 'src/app/og/fonts/ComicNeue-Regular.ttf')),
    readFile(join(process.cwd(), 'src/app/og/fonts/ComicNeue-Bold.ttf')),
    readFile(join(process.cwd(), 'public/profile_picture.jpg')),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#008080',
          color: '#000000',
          fontFamily: 'Comic Neue',
          fontSize: 22,
        }}
      >
        <div style={{ display: 'flex', flexGrow: 1, padding: '28px 40px' }}>
          <div style={{ ...outset, display: 'flex', flexDirection: 'column', width: '100%', padding: 4 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 10px',
                backgroundImage: 'linear-gradient(90deg, #000080, #1084d0)',
                color: '#ffffff',
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              <div style={{ display: 'flex' }}>{`${text.file} - Marco Di Toro - Notepad++`}</div>
              <div style={{ display: 'flex', gap: 4, color: '#000000', fontSize: 20 }}>
                {['_', '□', 'X'].map((label) => (
                  <div
                    key={label}
                    style={{ ...outset, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 30 }}
                  >
                    {label === '□' ? (
                      <div style={{ display: 'flex', width: 13, height: 11, border: '2px solid #000', borderTopWidth: 4 }} />
                    ) : (
                      label
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 28, padding: '6px 10px' }}>
              {text.menu.map((item) => (
                <div key={item} style={{ display: 'flex' }}>
                  {item}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, paddingLeft: 6 }}>
              {TABS.map((tab, i) => (
                <div
                  key={tab.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: i === 0 ? '8px 16px' : '5px 14px',
                    backgroundColor: i === 0 ? '#ffffff' : FACE,
                    borderTop: i === 0 ? '4px solid #ff9900' : '3px solid #ffffff',
                    borderLeft: '3px solid #ffffff',
                    borderRight: '3px solid #0a0a0a',
                    fontWeight: i === 0 ? 700 : 400,
                  }}
                >
                  <div style={{ display: 'flex', width: 14, height: 16, backgroundColor: tab.color }} />
                  {tab.name}
                </div>
              ))}
            </div>

            <div style={{ ...inset, display: 'flex', flexGrow: 1, backgroundColor: '#ffffff' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  width: 58,
                  padding: '16px 10px',
                  backgroundColor: '#e4e4e4',
                  color: '#808080',
                  lineHeight: 1.45,
                }}
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <div key={i} style={{ display: 'flex' }}>
                    {i + 1}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexGrow: 1, alignItems: 'center', justifyContent: 'space-between', padding: '0 40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, color: '#000080', lineHeight: 1.1 }}>
                    Marco Di Toro
                  </div>
                  <div style={{ display: 'flex', fontSize: 36, fontWeight: 700, marginTop: 8 }}>{text.role}</div>
                  <div style={{ display: 'flex', fontSize: 25, marginTop: 6 }}>{text.subtitle}</div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 26 }}>
                    {TAGS.map((tag) => (
                      <div key={tag} style={{ ...outset, display: 'flex', padding: '4px 14px' }}>
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ ...inset, display: 'flex', padding: 4, backgroundColor: FACE }}>
                  <img src={photoSrc} width={230} height={230} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ ...outset, display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px' }}>
          <div style={{ ...outset, display: 'flex', alignItems: 'center', gap: 10, padding: '2px 14px', fontWeight: 700 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', width: 22, gap: 2 }}>
              {['#ff0000', '#00a800', '#0055ff', '#ffcc00'].map((color) => (
                <div key={color} style={{ display: 'flex', width: 10, height: 10, backgroundColor: color }} />
              ))}
            </div>
            {text.start}
          </div>
          <div style={{ ...inset, display: 'flex', flexGrow: 1, padding: '2px 12px' }}>
            {`marcoditoro.com.br · ${text.status}`}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Comic Neue', data: regular, weight: 400, style: 'normal' },
        { name: 'Comic Neue', data: bold, weight: 700, style: 'normal' },
      ],
    },
  );
}
