import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  AlertTriangle, 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';

const ilkEkonomiVerileri = [
  { id: 1, baslik: "Dolar / TL (USDTRY)", deger: 32.45, birim: "TL", degisim: 2.4, kategori: "Döviz", tarih: "2026-05-31" },
  { id: 2, baslik: "Euro / TL (EURTRY)", deger: 35.12, birim: "TL", degisim: 1.1, kategori: "Döviz", tarih: "2026-05-31" },
  { id: 3, baslik: "Yıllık Enflasyon (TÜFE)", deger: 68.50, birim: "%", degisim: 3.1, kategori: "Enflasyon", tarih: "2026-05" },
  { id: 4, baslik: "BIST 100 Endeksi", deger: 10250, birim: "Puan", degisim: 1.8, kategori: "Borsa", tarih: "2026-05-31" },
  { id: 5, baslik: "Gram Altın (XAU/TRY)", deger: 2450, birim: "TL", degisim: -0.8, kategori: "Emtia", tarih: "2026-05-31" },
  { id: 6, baslik: "İşsizlik Oranı", deger: 8.7, birim: "%", degisim: -0.5, kategori: "İstihdam", tarih: "2026-04" },
];

export default function App() {
  const [liste, setListe] = useState([]);
  const [aramaKelimem, setAramaKelimem] = useState('');
  const [aktifSayfa, setAktifSayfa] = useState('anasayfa'); 
  const [pencereAcikMi, setPencereAcikMi] = useState(false);
  const [secilenKayit, setSecilenKayit] = useState(null);
  
  const [formBaslik, setFormBaslik] = useState('');
  const [formDeger, setFormDeger] = useState('');
  const [formBirim, setFormBirim] = useState('');
  const [formDegisim, setFormDegisim] = useState('');
  const [formKategori, setFormKategori] = useState('');
  const [formTarih, setFormTarih] = useState('');

  const [hesaplanacakPara, setHesaplanacakPara] = useState(100);
  const [secilenDovizTuru, setSecilenDovizTuru] = useState('USD');

  useEffect(() => {
    setListe(ilkEkonomiVerileri);
  }, []);

  const tehlikeSiniri = 2.0;

  const pencereyiAc = (kayit = null) => {
    if (kayit) {
      setSecilenKayit(kayit);
      setFormBaslik(kayit.baslik);
      setFormDeger(kayit.deger);
      setFormBirim(kayit.birim);
      setFormDegisim(kayit.degisim);
      setFormKategori(kayit.kategori);
      setFormTarih(kayit.tarih);
    } else {
      setSecilenKayit(null);
      setFormBaslik('');
      setFormDeger('');
      setFormBirim('');
      setFormDegisim('');
      setFormKategori('');
      setFormTarih('2026-05-31');
    }
    setPencereAcikMi(true);
  };

  const kaydetButonu = (e) => {
    e.preventDefault();
    
    if (secilenKayit) {
      const guncellenmisListe = liste.map((eleman) => {
        if (eleman.id === secilenKayit.id) {
          return {
            id: eleman.id,
            baslik: formBaslik,
            deger: Number(formDeger),
            birim: formBirim,
            degisim: Number(formDegisim),
            kategori: formKategori,
            tarih: formTarih
          };
        }
        return eleman;
      });
      setListe(guncellenmisListe);
    } else {
      const yeniEleman = {
        id: Date.now(),
        baslik: formBaslik,
        deger: Number(formDeger),
        birim: formBirim,
        degisim: Number(formDegisim),
        kategori: formKategori,
        tarih: formTarih
      };
      setListe([...liste, yeniEleman]);
    }
    setPencereAcikMi(false);
  };

  const veriSil = (id) => {
    if(window.confirm("Bu ekonomi verisini silmek istiyor musunuz?")) {
      const kalanlar = liste.filter(eleman => eleman.id !== id);
      setListe( kalanlar );
    }
  };

  const filtrelenmisListe = liste.filter(eleman => 
    eleman.baslik.toLowerCase().includes(aramaKelimem.toLowerCase()) ||
    eleman.kategori.toLowerCase().includes(aramaKelimem.toLowerCase())
  );

  const dolarDegeri = liste.find(e => e.baslik.includes("Dolar"))?.deger || 0;
  const bistDegeri = liste.find(e => e.kategori === "Borsa")?.deger || 0;
  const enflasyonDegeri = liste.find(e => e.kategori === "Enflasyon")?.deger || 0;
  const altinDegeri = liste.find(e => e.kategori === "Emtia")?.deger || 0;

  const limitAsimiVarMi = liste.some(eleman => eleman.degisim >= tehlikeSiniri);

  return (
    <div style={{ backgroundColor: '#020617', color: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif', paddingBottom: '40px' }}>
      
      <header style={{ backgroundColor: '#0f172a', borderBottom: '1px solid #334155', padding: '20px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ backgroundColor: '#10b981', padding: '8px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity color="#020617" size={22} strokeWidth={3} />
            </div>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: '900', margin: 0, letterSpacing: '1px', color: '#fff' }}>Ekonomi Takip ve Analiz Paneli</h1>
              <p style={{ fontSize: '10px', color: '#10b981', margin: 0, fontWeight: 'bold' }}>SİSTEM DURUMU: AKTİF</p>
            </div>
          </div>

          <nav style={{ display: 'flex', gap: '5px', backgroundColor: '#020617', padding: '4px', borderRadius: '10px', border: '1px solid #1e293b' }}>
            <button onClick={() => setAktifSayfa('anasayfa')} style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', backgroundColor: aktifSayfa === 'anasayfa' ? '#10b981' : 'transparent', color: aktifSayfa === 'anasayfa' ? '#020617' : '#94a3b8' }}>Canlı Göstergeler</button>
            <button onClick={() => setAktifSayfa('tablosayfasi')} style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', backgroundColor: aktifSayfa === 'tablosayfasi' ? '#10b981' : 'transparent', color: aktifSayfa === 'tablosayfasi' ? '#020617' : '#94a3b8' }}>Verileri Düzenle</button>
            <button onClick={() => setAktifSayfa('hesaplamasayfasi')} style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', backgroundColor: aktifSayfa === 'hesaplamasayfasi' ? '#10b981' : 'transparent', color: aktifSayfa === 'hesaplamasayfasi' ? '#020617' : '#94a3b8' }}>Döviz Çevirici</button>
          </nav>

        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '20px auto', padding: '0 15px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {limitAsimiVarMi && (
          <div style={{ background: 'linear-gradient(to right, #450a0a, #0f172a)', borderLeft: '4px solid #ef4444', padding: '16px', borderRadius: '12px', border: '1px solid #7f1d1d' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
              <AlertTriangle color="#ef4444" size={22} style={{ marginTop: '2px' }} />
              <div>
                <h3 style={{ margin: 0, fontWeight: '900', color: '#ef4444', fontSize: '14px' }}>Yüksek Değişim Gösteren Değerler (Risk Uyarısı)</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#94a3b8' }}>
                  Belirlediğimiz limit olan <span style={{ color: '#ef4444', fontWeight: 'bold' }}>%{tehlikeSiniri}</span> üzerinde artış gösteren kartlar:
                </p>
                <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {liste.filter(e => e.degisim >= tehlikeSiniri).map(e => (
                    <span key={e.id} style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', fontSize: '11px', padding: '4px 10px', borderRadius: '6px', fontWeight: 'bold' }}>
                      {e.baslik}: +%{e.degisim}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {aktifSayfa === 'anasayfa' && (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            
            <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #10b981' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>DOLAR KURU</p>
                  <h3 style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: '900', color: '#fff' }}>{dolarDegeri.toFixed(2)} <span style={{ fontSize: '12px', color: '#64748b' }}>TL</span></h3>
                </div>
                <div style={{ backgroundColor: 'rgba(16,185,129,0.1)', padding: '8px', borderRadius: '10px', color: '#10b981' }}><ArrowUpRight size={18} /></div>
              </div>
              <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: '#10b981', fontWeight: 'bold' }}>+%2.40 <span style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '5px' }}>Son Değişim</span></p>
            </div>

            <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #10b981' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>BIST 100 ENDEKSİ</p>
                  <h3 style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: '900', color: '#fff' }}>{bistDegeri.toLocaleString()}</h3>
                </div>
                <div style={{ backgroundColor: 'rgba(16,185,129,0.1)', padding: '8px', borderRadius: '10px', color: '#10b981' }}><TrendingUp size={18} /></div>
              </div>
              <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: '#10b981', fontWeight: 'bold' }}>+%1.80 <span style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '5px' }}>Borsa Kapanış</span></p>
            </div>

            <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #ef4444' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>YILLIK ENFLASYON</p>
                  <h3 style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: '900', color: '#fff' }}>%{enflasyonDegeri}</h3>
                </div>
                <div style={{ backgroundColor: 'rgba(239,68,68,0.1)', padding: '8px', borderRadius: '10px', color: '#ef4444' }}><ArrowDownRight size={18} /></div>
              </div>
              <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: '#ef4444', fontWeight: 'bold' }}>+%3.10 <span style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '5px' }}>Yıllık Artış</span></p>
            </div>

            <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #ef4444' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>GRAM ALTIN</p>
                  <h3 style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: '900', color: '#fff' }}>{altinDegeri} <span style={{ fontSize: '12px', color: '#64748b' }}>TL</span></h3>
                </div>
                <div style={{ backgroundColor: 'rgba(239,68,68,0.1)', padding: '8px', borderRadius: '10px', color: '#ef4444' }}><ArrowDownRight size={18} /></div>
              </div>
              <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: '#ef4444', fontWeight: 'bold' }}>-%0.80 <span style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '5px' }}>Düşüş</span></p>
            </div>

          </section>
        )}

        {aktifSayfa === 'anasayfa' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            
            <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #1e293b' }}>
              <h2 style={{ fontSize: '12px', fontWeight: '900', margin: '0 0 15px 0', letterSpacing: '1px', color: '#fff' }}>TAKİP ETTİĞİMİZ EKONOMİ VERİLERİ</h2>
              <div>
                {liste.map(e => (
                  <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', backgroundColor: '#020617', borderRadius: '12px', marginBottom: '10px', border: '1px solid #1e293b' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold', color: '#fff' }}>{e.baslik}</h4>
                      <p style={{ margin: '2px 0 0 0', fontSize: '11px', color: '#64748b' }}>Tür: {e.kategori} • Güncelleme: {e.tarih}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '14px', fontWeight: '900', color: '#fff', backgroundColor: '#0f172a', padding: '6px 12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                        {e.deger} {e.birim}
                      </span>
                      <p style={{ margin: '6px 0 0 0', fontSize: '11px', fontWeight: 'bold', color: e.degisim > 0 ? '#10b981' : '#ef4444' }}>
                        {e.degisim > 0 ? `+%${e.degisim}` : `%${e.degisim}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #1e293b', background: 'linear-gradient(to bottom, #0f172a, #020617)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ fontSize: '12px', fontWeight: '900', color: '#10b981', margin: '0 0 10px 0' }}>SİSTEM BİLGİLERİ</h2>
                <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.6', margin: 0 }}>
                  Bu panel piyasadaki güncel borsa, döviz ve makroekonomik verileri izlemek ve simüle etmek amacıyla hazırlanmıştır. Yukarıdaki uyarı paneli, belirlenen risk eşiğini aşan hareketleri süzmektedir.
                </p>
                <div style={{ marginTop: '15px', padding: '12px', backgroundColor: '#020617', borderRadius: '10px', border: '1px solid #1e293b', fontSize: '11px', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <p style={{ margin: 0 }}><strong>Bağlantı Durumu:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>● Çevrimiçi</span></p>
                  <p style={{ margin: 0 }}><strong>İzleme Limiti:</strong> %{tehlikeSiniri}</p>
                </div>
              </div>
              <button onClick={() => setAktifSayfa('tablosayfasi')} style={{ backgroundColor: '#10b981', color: '#020617', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', width: '100%', marginTop: '20px' }}>Tablo Sayfasına Git</button>
            </div>

          </div>
        )}

        {aktifSayfa === 'tablosayfasi' && (
          <div style={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', overflow: 'hidden' }}>
            <div style={{ padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.2)', borderBottom: '1px solid #1e293b' }}>
              <input 
                type="text" 
                placeholder="Listede arama yapın..."
                value={aramaKelimem}
                onChange={(e) => setAramaKelimem(e.target.value)}
                style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', width: '240px' }}
              />
              <button onClick={() => pencereyiAc(null)} style={{ backgroundColor: '#10b981', color: '#020617', border: 'none', padding: '10px 18px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>
                <Plus size={14} strokeWidth={3} /> Yeni Veri Ekle
              </button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr>
                    <th style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '12px 16px', fontWeight: 'bold', borderBottom: '1px solid #1e293b' }}>Ekonomi Başlığı</th>
                    <th style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '12px 16px', fontWeight: 'bold', borderBottom: '1px solid #1e293b' }}>Kategori</th>
                    <th style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '12px 16px', fontWeight: 'bold', borderBottom: '1px solid #1e293b' }}>Değeri</th>
                    <th style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '12px 16px', fontWeight: 'bold', borderBottom: '1px solid #1e293b' }}>Değişim Oranı</th>
                    <th style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '12px 16px', fontWeight: 'bold', borderBottom: '1px solid #1e293b' }}>Tarih</th>
                    <th style={{ backgroundColor: '#020617', color: '#94a3b8', padding: '12px 16px', fontWeight: 'bold', borderBottom: '1px solid #1e293b', textAlign: 'center' }}>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {filtrelenmisListe.length > 0 ? (
                    filtrelenmisListe.map((e) => (
                      <tr key={e.id}>
                        <td style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,41,59,0.5)', color: '#fff', fontWeight: 'bold' }}>{e.baslik}</td>
                        <td style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,41,59,0.5)' }}>
                          <span style={{ backgroundColor: '#020617', border: '1px solid #1e293b', color: '#94a3b8', padding: '3px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold' }}>{e.kategori}</span>
                        </td>
                        <td style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,41,59,0.5)', color: '#fff', fontWeight: 'bold' }}>{e.deger} {e.birim}</td>
                        <td style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,41,59,0.5)', fontWeight: 'bold', color: e.degisim >= 0 ? '#10b981' : '#ef4444' }}>
                          {e.degisim >= 0 ? `+%${e.degisim}` : `%${e.degisim}`}
                        </td>
                        <td style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,41,59,0.5)', color: '#64748b' }}>{e.tarih}</td>
                        <td style={{ padding: '14px 16px', borderBottom: '1px solid rgba(30,41,59,0.5)' }}>
                          <div style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
                            <button onClick={() => pencereyiAc(e)} style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer', padding: '5px' }}><Edit2 size={14} /></button>
                            <button onClick={() => veriSil(e.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '5px' }}><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: '#64748b', fontStyle: 'italic' }}>Aradığınız kritere uygun veri bulunamadı.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {aktifSayfa === 'hesaplamasayfasi' && (
          <div style={{ backgroundColor: '#0f172a', padding: '20px', borderRadius: '16px', border: '1px solid #1e293b', maxWidth: '400px', margin: '0 auto', width: '100%' }}>
            <h2 style={{ fontSize: '14px', fontWeight: '900', color: '#10b981', margin: '0 0 15px 0', borderBottom: '1px solid #1e293b', paddingBottom: '10px' }}>TL DEĞERİ HESAPLAMA MODÜLÜ</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '10px', color: '#64748b', fontWeight: 'bold', marginBottom: '5px' }}>ELDEKİ PARA (TL)</label>
                <input type="number" value={hesaplanacakPara} onChange={(e) => setHesaplanacakPara(Number(e.target.value))} style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', width: '100%' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '10px', color: '#64748b', fontWeight: 'bold', marginBottom: '5px' }}>HESAPLANACAK DÖVİZ TÜRÜ</label>
                <select value={secilenDovizTuru} onChange={(e) => setSecilenDovizTuru(e.target.value)} style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%', fontWeight: 'bold' }}>
                  <option value="USD">Amerikan Doları (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                </select>
              </div>
              <div style={{ backgroundColor: '#020617', padding: '15px', borderRadius: '12px', border: '1px solid #1e293b', textAlign: 'center', marginTop: '10px' }}>
                <p style={{ margin: 0, fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>DÖVİZ MİKTARI KARŞILIĞI</p>
                <h4 style={{ margin: '5px 0 0 0', fontSize: '24px', fontWeight: '950', color: '#10b981' }}>
                  {secilenDovizTuru === 'USD' 
                    ? `${(hesaplanacakPara / dolarDegeri).toFixed(2)} $` 
                    : `${(hesaplanacakPara / (liste.find(e => e.baslik.includes("Euro"))?.deger || 1)).toFixed(2)} €`
                  }
                </h4>
              </div>
            </div>
          </div>
        )}
      </main>

      {pencereAcikMi && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #334155', width: '100%', maxWidth: '400px', overflow: 'hidden' }}>
            
            <div style={{ backgroundColor: '#020617', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b' }}>
              <h3 style={{ margin: 0, fontSize: '13px', fontWeight: '900', color: '#fff' }}>{secilenKayit ? 'VERİYİ GÜNCELLE' : 'YENİ VERİ EKLE'}</h3>
              <button onClick={() => setPencereAcikMi(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            
            <form onSubmit={kaydetButonu} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '11px', color: '#94a3b8', fontWeight: 'bold' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '4px' }}>EKONOMİ BAŞLIĞI</label>
                <input type="text" required value={formBaslik} onChange={(e) => setFormBaslik(e.target.value)} placeholder="Örn: İngiliz Sterlini (GBP)" style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%' }} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px' }}>KATEGORİ</label>
                  <input type="text" required value={formKategori} onChange={(e) => setFormKategori(e.target.value)} placeholder="Döviz, Borsa vb." style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px' }}>TARİH / DÖNEM</label>
                  <input type="text" required value={formTarih} onChange={(e) => setFormTarih(e.target.value)} placeholder="2026-05" style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px' }}>GÜNCEL DEĞER</label>
                  <input type="number" step="any" required value={formDeger} onChange={(e) => setFormDeger(e.target.value)} style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px' }}>BİRİMİ</label>
                  <input type="text" required value={formBirim} onChange={(e) => setFormBirim(e.target.value)} placeholder="TL, %" style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '4px' }}>DEĞİŞİM ORANI (%)</label>
                <input type="number" step="any" required value={formDegisim} onChange={(e) => setFormDegisim(e.target.value)} placeholder="Örn: 1.5" style={{ backgroundColor: '#020617', border: '1px solid #334155', color: '#fff', padding: '8px 12px', borderRadius: '8px', width: '100%' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'end', gap: '10px', marginTop: '10px', borderTop: '1px solid #1e293b', paddingTop: '15px' }}>
                <button type="button" onClick={() => setPencereAcikMi(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontWeight: 'bold' }}>İPTAL</button>
                <button type="submit" style={{ backgroundColor: '#10b981', color: '#020617', border: 'none', padding: '10px 18px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}>KAYDET</button>
              </div>
            </form>

          </div>
        </div>
      )}

      <footer style={{ marginTop: '40px', borderTop: '1px solid #1e293b', padding: '20px 0', textAlign: 'center', fontSize: '10px', color: '#64748b', fontWeight: 'bold' }}>
        <p>Ekonomi Göstergeleri Paneli </p>
      </footer>

    </div>
  );
}
