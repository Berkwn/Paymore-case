# PaymoreCase

Paymore finansal yönetim paneli vaka çalışmasıdır. Bu proje, binlerce finansal işlem verisini performanslı, tip güvenli ve kullanıcı dostu bir şekilde sunmak üzere tasarlanmıştır.

Canlı Demo (Live)
Projenin canlı versiyonuna buradan ulaşabilirsiniz: paymore-case.vercel.app


Teknik Özellikler & Challenge Çözümleri

Bu projede dökümanda belirtilen kritik iş kuralları aşağıdaki yaklaşımlarla çözülmüştür:

- **Infinite Scroll (Performans):** Herhangi bir dış kütüphane kullanılmadan, RxJS `combineLatest` ve `@HostListener` ile 12'şer kayıtlık dilimler (slice) halinde yükleme mekanizması kurulmuştur. Bu sayede DOM yükü minimize edilmiştir.
- **Custom Pipe (Data Transformation):** `paymentType` sayısal değerlerini (1: Kredi Kartı, 2: Nakit vb.) metne dönüştüren ve "edge case" yönetimi yapan özel bir pipe geliştirilmiştir.
- **Safe Navigation:** API'den gelebilecek `null` veya eksik veriler (context, branch vb.) için TypeScript Interface seviyesinde önlem alınmış ve arayüzde  ile çökme riskleri engellenmiştir.
- **RxJS & State Management:** Veri akışı `Observable` stream'ler üzerinden yönetilmiş, `shareReplay` ile caching sağlanmış ve `async pipe` ile memory leak riskleri ortadan kaldırılmıştır.
- **Modern Mimari:** Angular 17+ Standalone Component yapısı ve yeni `@for` control flow mekanizması kullanılmıştır.

 Kurulum ve Çalıştırma

Projeyi lokalinizde ayağa kaldırmak için:

1. **Repoyu Klonlayın:**
   ```bash
   git clone [https://github.com/Berkwn/Paymore-case.git](https://github.com/Berkwn/Paymore-case.git)
   cd Paymore-case
Bağımlılıkları Yükleyin:

Bash

npm install
Uygulamayı Başlatın:

Bash

ng serve
Tarayıcıdan http://localhost:4200 adresine gidin.


 Proje Yapısı ;
core/: Servisler, Guardlar ve Modeller (Global iş mantığı)

features/: Sayfa bazlı komponentler (Login, Dashboard)

shared/: Custom Pipelar ve ortak kart komponentleri
