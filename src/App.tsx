/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden text-center border border-slate-100">
        <div className="p-10">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Hallo willkommen
          </h1>
          
          <div className="mt-8 relative rounded-2xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50">
            {/* 
              Hinweis: Da ich nicht direkt auf das im Chat hochgeladene Bild zugreifen kann, 
              habe ich hier ein Platzhalter-Bild eingefügt. 
              Du kannst dein Bild links im Datei-Explorer hochladen (z.B. als 'bild.png' in einen 'public' Ordner) 
              und den src-Pfad unten anpassen (z.B. src="/bild.png").
            */}
            <img 
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop" 
              alt="Willkommen" 
              className="w-full h-auto object-cover max-h-[600px]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
