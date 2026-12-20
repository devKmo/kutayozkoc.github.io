# kutayozkoc.com

Next.js ve React Three Fiber ile kurulmuş kişisel site.

```
npm install
npm run dev     # http://localhost:3000
npm run build   # yayın derlemesi
npm test        # takım dengeleme testleri
```

## Nereden ne değişir

- **İletişim bağlantıları:** `lib/site.ts`. Boş bırakılanlar sitede görünmez.
- **Projeler:** `lib/projects.ts`
- **Yeni yazı:** `content/yazilar/` içine `title`, `summary` ve `date` alanları olan bir `.md` dosyası ekle. Dosya adı, yazının adresi olur.
- **Ana sayfa metinleri:** `components/Home.tsx`
- **Biyografi:** `app/(gunduz)/hakkimda/page.tsx`
- **Kamera durakları:** `components/scene/chapters.ts`

`public/` içindeki `atolye*.webp` ve `og.jpg`, 3D sahnenin ekran görüntüleridir. Sahneyi belirgin değiştirirsen bunları da yenile.

## Yayın

`main` dalına gönderilen her değişiklik `.github/workflows/yayinla.yml` ile derlenip GitHub Pages'te yayınlanır. Site kök adreste (kutayozkoc.com) çalışacak şekilde ayarlı; `kullanici.github.io/depo-adi/` gibi bir alt adreste görseller ve stiller yüklenmez.
