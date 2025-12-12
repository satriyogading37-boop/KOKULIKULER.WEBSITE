// Data budaya Indonesia lengkap untuk semua kategori dan pulau
const culturalData = {
    markers: [
        // ===== PULAU SUMATERA =====
        {
            id: 1,
            title: "Rendang - Sumatera Barat",
            description: "Makanan tradisional Minangkabau yang telah diakui sebagai makanan terenak di dunia.",
            category: "kuliner",
            region: "sumatera",
            position: { lat: -0.95, lng: 100.3531 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Rendang - Kelezatan Warisan Minangkabau",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYgZnj4mwT0DRYt9-N500ezR1borgq1boT1g&s",
                content: `
                    <p>Rendang adalah hidangan tradisional khas Minangkabau, Sumatera Barat, Indonesia, yang terkenal di seluruh dunia. Hidangan ini terbuat dari daging (umumnya daging sapi) yang dimasak perlahan dalam santan dan aneka rempah-rempah selama berjam-jam hingga kuahnya mengering dan mengental, menghasilkan potongan daging berwarna cokelat tua hingga kehitaman. </p>
                    
                    <h3>Sejarah dan Asal-usul</h3>
                    <p>Rendang diperkirakan telah ada sejak abad ke-16, awalnya dibuat sebagai makanan yang tahan lama untuk dibawa dalam perjalanan jauh oleh masyarakat Minangkabau yang merantau.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Asal Daerah</strong>
                            <p>Minangkabau, Sumatera Barat</p>
                        </div>
                        <div class="detail-item">
                            <strong>Waktu Masak</strong>
                            <p>4-8 jam</p>
                        </div>
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Daging sapi, santan, rempah-rempah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Status</strong>
                            <p>Warisan Budaya Tak Benda</p>
                        </div>
                    </div>
                    
                    <h3>Proses Pembuatan</h3>
                    <p>Rendang dibuat melalui tiga tahap utama: gulai, kalio, dan rendang. Proses ini memakan waktu 4-8 jam dengan api kecil.</p>
                    
                    <h3>Makna Budaya</h3>
                    <p>Dalam budaya Minangkabau, rendang memiliki filosofi yang dalam. Empat bahan utamanya melambangkan kesatuan masyarakat Minang.</p>
                `,
                tags: ["Kuliner", "Sumatera", "Warisan Budaya"]
            }
        },
        {
            id: 2,
            title: "Ulos - Sumatera Utara",
            description: "Kain tenun tradisional Batak yang memiliki makna filosofis mendalam.",
            category: "pakaian",
            region: "sumatera",
            position: { lat: 2.3547, lng: 98.6119 },
            color: "#9b59b6",
            icon: "fas fa-tshirt",
            article: {
                title: "Kain Ulos - Simbol Kebersamaan Suku Batak",
                image: "https://asset.kompas.com/crops/042Fwpeldkinc3FpHx23aJHeomU=/423x0:5242x3213/1200x800/data/photo/2025/12/05/6932462f276b0.jpeg",
                content: `
                    <p>Ulos adalah kain tenun tradisional khas Batak dari Sumatera Utara yang memiliki nilai spiritual dan sosial yang tinggi.</p>
                    
                    <h3>Jenis-jenis Ulos</h3>
                    <ul>
                        <li><strong>Ulos Ragidup</strong>: Untuk upacara adat penting</li>
                        <li><strong>Ulos Ragihotang</strong>: Simbol ikatan kekeluargaan</li>
                        <li><strong>Ulos Sibolang</strong>: Untuk upacara kematian</li>
                        <li><strong>Ulos Sadum</strong>: Hadiah dalam pernikahan</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Warna Dominan</strong>
                            <p>Merah, hitam, putih, emas</p>
                        </div>
                        <div class="detail-item">
                            <strong>Teknik Tenun</strong>
                            <p>ATBM (Alat Tenun Bukan Mesin)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Waktu Pembuatan</strong>
                            <p>2 minggu - 1 bulan</p>
                        </div>
                        <div class="detail-item">
                            <strong>Status</strong>
                            <p>Warisan Budaya Tak Benda</p>
                        </div>
                    </div>
                `,
                tags: ["Pakaian Adat", "Batak", "Tenun"]
            }
        },
        {
            id: 3,
            title: "Gordang Sambilan - Sumatera Utara",
            description: "Ensambel musik tradisional Batak dengan sembilan drum.",
            category: "musik",
            region: "sumatera",
            position: { lat: 1.4870, lng: 99.2434 },
            color: "#2ecc71",
            icon: "fas fa-music",
            article: {
                title: "Gordang Sambilan - Orkestra Sakral Batak",
                image: "https://awsimages.detik.net.id/community/media/visual/2022/10/09/gordang-sambilan_43.jpeg?w=650&q=90",
                content: `
                    <p>Gordang Sambilan adalah ensambel musik tradisional Batak yang terdiri dari sembilan drum dengan ukuran berbeda.</p>
                    
                    <h3>Fungsi dan Makna</h3>
                    <ul>
                        <li>Pengiring upacara adat penting</li>
                        <li>Komunikasi dengan leluhur</li>
                        <li>Simbol kekuatan dan persatuan</li>
                        <li>Pengiring tari tor-tor</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Jumlah Drum</strong>
                            <p>9 buah (sambilan)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Bahan</strong>
                            <p>Kayu nangka, kulit kerbau</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi Utama</strong>
                            <p>Upacara adat sakral</p>
                        </div>
                    </div>
                `,
                tags: ["Musik", "Batak", "Tradisional"]
            }
        },
        {
            id: 4,
            title: "Rumah Gadang - Sumatera Barat",
            description: "Rumah adat Minangkabau dengan arsitektur atap bergonjong yang unik.",
            category: "rumah",
            region: "sumatera",
            position: { lat: -0.3056, lng: 100.3692 },
            color: "#1abc9c",
            icon: "fas fa-home",
            article: {
                title: "Rumah Gadang - Arsitektur Matrilineal Minangkabau",
                image: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_720,ar_2048:1152/v1538993445/fbojtct8wuo5ljka2vjz.jpg",
                content: `
                    <p>Rumah Gadang adalah rumah tradisional Minangkabau dengan atap bergonjong menyerupai tanduk kerbau.</p>
                    
                    <h3>Ciri Khas</h3>
                    <ul>
                        <li>Atap bergonjong berjumlah ganjil</li>
                        <li>Tiang penyangga yang banyak</li>
                        <li>Ukiran ornamen yang kaya makna</li>
                        <li>Tanpa paku, menggunakan sistem pasak</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Kayu, ijuk, bambu</p>
                        </div>
                        <div class="detail-item">
                            <strong>Jumlah Gonjong</strong>
                            <p>3, 5, 7, atau 9</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi Utama</strong>
                            <p>Tempat tinggal keluarga besar</p>
                        </div>
                        <div class="detail-item">
                            <strong>Sistem Kekerabatan</strong>
                            <p>Matrilineal</p>
                        </div>
                    </div>
                `,
                tags: ["Rumah Adat", "Minangkabau", "Arsitektur"]
            }
        },
        {
            id: 5,
            title: "Tabuik - Sumatera Barat",
            description: "Tradisi peringatan wafatnya cucu Nabi Muhammad di Pariaman.",
            category: "adat",
            region: "sumatera",
            position: { lat: -0.6260, lng: 100.1184 },
            color: "#f39c12",
            icon: "fas fa-landmark",
            article: {
                title: "Tabuik - Tradisi Religius di Pariaman",
                image: "https://hypeabis.id/assets/photo/20230903234352000000HusnulFikri085766512919HoyakTabuikBudayaPariaman.jpg",
                content: `
                    <p>Tabuik adalah tradisi tahunan di Pariaman, Sumatera Barat untuk memperingati wafatnya cucu Nabi Muhammad, Hasan dan Husain.</p>
                    
                    <h3>Prosesi Tabuik</h3>
                    <ul>
                        <li>Pembuatan keranda kayu berhias</li>
                        <li>Prosesi pengambilan tanah</li>
                        <li>Arak-arakan Tabuik ke pantai</li>
                        <li>Pelemparan Tabuik ke laut</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Waktu Pelaksanaan</strong>
                            <p>1-10 Muharram</p>
                        </div>
                        <div class="detail-item">
                            <strong>Lokasi</strong>
                            <p>Pariaman, Sumatera Barat</p>
                        </div>
                        <div class="detail-item">
                            <strong>Nilai Budaya</strong>
                            <p>Akulturasi Islam dan budaya lokal</p>
                        </div>
                    </div>
                `,
                tags: ["Tradisi", "Sumatera", "Religi"]
            }
        },
        {
            id: 29,
            title: "Tari Piring - Sumatera Barat",
            description: "Tarian tradisional Minangkabau dengan piring sebagai properti utama.",
            category: "tarian",
            region: "sumatera",
            position: { lat: -0.9392, lng: 100.3545 },
            color: "#3498db",
            icon: "fas fa-user-circle",
            article: {
                title: "Tari Piring - Keanggunan dalam Gerak dan Piring",
                image: "https://thrilldaplaya.com/wp-content/uploads/2025/06/Tari-Piring-dalam-Acara-dan-Festival-Festival-Budaya-.webp",
                content: `
                    <p>Tari Piring adalah tarian tradisional Minangkabau yang menggunakan piring sebagai properti utama. Penari menari dengan gerakan cepat dan lincah sambil memegang piring di telapak tangan.</p>
                    
                    <h3>Sejarah dan Asal-usul</h3>
                    <p>Tari Piring berasal dari daerah Solok, Sumatera Barat. Awalnya tarian ini merupakan ritual ucapan syukur masyarakat Minangkabau kepada dewa-dewa setelah panen yang melimpah.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Asal Daerah</strong>
                            <p>Solok, Sumatera Barat</p>
                        </div>
                        <div class="detail-item">
                            <strong>Jumlah Penari</strong>
                            <p>Biasanya 3-7 orang (bisa lebih)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Musik Pengiring</strong>
                            <p>Talempong dan saluang</p>
                        </div>
                        <div class="detail-item">
                            <strong>Status</strong>
                            <p>Warisan Budaya Tak Benda</p>
                        </div>
                    </div>
                    
                    <h3>Gerakan dan Makna</h3>
                    <p>Tari Piring memiliki gerakan yang khas seperti meniti, mengayun, memutar, dan melempar piring. Setiap gerakan memiliki makna filosofis:</p>
                    <ul>
                        <li><strong>Gerakan meniti</strong>: Melambangkan kehidupan yang penuh tantangan</li>
                        <li><strong>Gerakan memutar</strong>: Simbol siklus kehidupan</li>
                        <li><strong>Gerakan melempar piring</strong>: Pengorbanan dan kesediaan berbagi</li>
                        <li><strong>Gerakan mengayun</strong>: Harmoni dengan alam</li>
                    </ul>
                    
                    <h3>Properti Tari</h3>
                    <p>Penari menggunakan 2-4 piring di setiap telapak tangan. Piring biasanya terbuat dari keramik atau logam yang dihias. Kostum penari berupa baju kurung dan songket Minangkabau dengan warna cerah.</p>
                `,
                tags: ["Tarian", "Minangkabau", "Sumatera"]
            }
        },

        // ===== PULAU JAWA =====
        {
            id: 6,
            title: "Gudeg - Yogyakarta",
            description: "Makanan tradisional Yogyakarta yang terbuat dari nangka muda.",
            category: "kuliner",
            region: "jawa",
            position: { lat: -7.7956, lng: 110.3695 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Gudeg - Kuliner Legendaris Yogyakarta",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkSUz-bLSOeA323fTVN5p0LNVzIvPGEepaEA&s",
                content: `
                    <p>Gudeg adalah makanan khas Yogyakarta dan Jawa Tengah yang terbuat dari nangka muda yang dimasak dengan santan dan rempah-rempah.</p>
                    
                    <h3>Sejarah Gudeg</h3>
                    <p>Gudeg diperkirakan telah ada sejak abad ke-16, pada masa berdirinya Kerajaan Mataram di Kotagede.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Nangka muda, santan, gula merah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Warna Khas</strong>
                            <p>Coklat tua dari daun jati</p>
                        </div>
                        <div class="detail-item">
                            <strong>Waktu Masak</strong>
                            <p>6-8 jam dengan api kecil</p>
                        </div>
                        <div class="detail-item">
                            <strong>Pelengkap</strong>
                            <p>Nasi, ayam, telur, tahu/tempe</p>
                        </div>
                    </div>
                `,
                tags: ["Kuliner", "Yogyakarta", "Jawa"]
            }
        },
        {
            id: 7,
            title: "Batik Jawa",
            description: "Kain tradisional dengan teknik pewarnaan menggunakan malam.",
            category: "pakaian",
            region: "jawa",
            position: { lat: -7.5755, lng: 110.8243 },
            color: "#9b59b6",
            icon: "fas fa-tshirt",
            article: {
                title: "Batik Jawa - Warisan Budaya Dunia",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWh97o3lIg64KvIbRBXg4N4NEusP-C7PHsYQ&s",
                content: `
                    <p>Batik adalah kain tradisional Indonesia yang dibuat dengan teknik pewarnaan menggunakan malam (lilin) untuk menahan warna tertentu.</p>
                    
                    <h3>Jenis-jenis Batik</h3>
                    <ul>
                        <li><strong>Batik Tulis</strong>: Dibuat manual dengan canting</li>
                        <li><strong>Batik Cap</strong>: Menggunakan cap tembaga</li>
                        <li><strong>Batik Kombinasi</strong>: Gabungan tulis dan cap</li>
                        <li><strong>Batik Printing</strong>: Dicetak mesin</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Teknik Pembuatan</strong>
                            <p>Canting tulis, cap, printing</p>
                        </div>
                        <div class="detail-item">
                            <strong>Warna Tradisional</strong>
                            <p>Sogan (coklat), indigo (biru)</p>
                        </div>
                        <div class="detail-item">
                            <strong>UNESCO</strong>
                            <p>Warisan Kemanusiaan (2009)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Hari Batik</strong>
                            <p>2 Oktober</p>
                        </div>
                    </div>
                `,
                tags: ["Batik", "Pakaian", "UNESCO"]
            }
        },
        {
            id: 8,
            title: "Gamelan Jawa",
            description: "Ensambel musik tradisional Jawa dengan berbagai alat musik perkusi.",
            category: "musik",
            region: "jawa",
            position: { lat: -7.8000, lng: 110.3667 },
            color: "#2ecc71",
            icon: "fas fa-music",
            article: {
                title: "Gamelan - Orkestra Tradisional Jawa",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHynorPAwDlGUCyShohggsJ_xtavRby7V60A&s",
                content: `
                    <p>Gamelan adalah ensambel musik tradisional Jawa yang terdiri dari berbagai alat musik perkusi metalofon, gong, dan kendang.</p>
                    
                    <h3>Instrumen Utama</h3>
                    <ul>
                        <li><strong>Saron</strong>: Metalofon dengan bilah logam</li>
                        <li><strong>Bonang</strong>: Set gong kecil</li>
                        <li><strong>Gong</strong>: Penanda siklus musik</li>
                        <li><strong>Kendang</strong>: Pengatur irama</li>
                        <li><strong>Gender</strong>: Metalofon dengan bilah tipis</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Tangga Nada</strong>
                            <p>Slendro dan Pelog</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Upacara adat, wayang, tari</p>
                        </div>
                        <div class="detail-item">
                            <strong>UNESCO</strong>
                            <p>Warisan Budaya Tak Benda (2021)</p>
                        </div>
                    </div>
                `,
                tags: ["Musik", "Gamelan", "Jawa"]
            }
        },
        {
            id: 9,
            title: "Joglo - Jawa Tengah",
            description: "Rumah adat Jawa dengan atap berbentuk limas.",
            category: "rumah",
            region: "jawa",
            position: { lat: -7.5667, lng: 110.8167 },
            color: "#1abc9c",
            icon: "fas fa-home",
            article: {
                title: "Rumah Joglo - Arsitektur Tradisional Jawa",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRapjR_PDfYdq1PHFSdArA877KtW-An767l5Q&s",
                content: `
                    <p>Rumah Joglo adalah rumah tradisional Jawa dengan atap berbentuk limas yang memiliki makna filosofis mendalam.</p>
                    
                    <h3>Struktur Rumah Joglo</h3>
                    <ul>
                        <li><strong>Pendapa</strong>: Ruang depan untuk menerima tamu</li>
                        <li><strong>Pringgitan</strong>: Ruang transisi</li>
                        <li><strong>Dalem</strong>: Ruang keluarga</li>
                        <li><strong>Sentong</strong>: Kamar tidur</li>
                        <li><strong>Gandhok</strong>: Ruang samping</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Kayu jati, kayu sengon</p>
                        </div>
                        <div class="detail-item">
                            <strong>Atap</strong>
                            <p>Genteng atau sirap kayu</p>
                        </div>
                        <div class="detail-item">
                            <strong>Filosofi</strong>
                            <p>Keselarasan manusia-alam-Tuhan</p>
                        </div>
                    </div>
                `,
                tags: ["Rumah Adat", "Jawa", "Arsitektur"]
            }
        },
        {
            id: 10,
            title: "Sekaten - Yogyakarta",
            description: "Tradisi peringatan Maulid Nabi Muhammad di Keraton Yogyakarta.",
            category: "adat",
            region: "jawa",
            position: { lat: -7.8050, lng: 110.3639 },
            color: "#f39c12",
            icon: "fas fa-landmark",
            article: {
                title: "Sekaten - Tradisi Keraton Yogyakarta",
                image: "https://bakpiakukustugu.co.id/uploads/compress/fbccbaeb66de6a317c65450cd4b13265.webp",
                content: `
                    <p>Sekaten adalah tradisi tahunan di Keraton Yogyakarta untuk memperingati Maulid Nabi Muhammad SAW yang berlangsung selama seminggu.</p>
                    
                    <h3>Rangkaian Acara Sekaten</h3>
                    <ul>
                        <li><strong>Miyos Gongso</strong>: Pembukaan dengan arak-arakan gamelan</li>
                        <li><strong>Kondangan Gunungan</strong>: Gunungan hasil bumi dibagikan</li>
                        <li><strong>Grebeg Mulud</strong>: Puncak acara dengan gunungan raksasa</li>
                        <li><strong>Pengembalian Gamelan</strong>: Gamelan dikembalikan ke keraton</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Waktu</strong>
                            <p>5-12 Rabiul Awal</p>
                        </div>
                        <div class="detail-item">
                            <strong>Lokasi</strong>
                            <p>Alun-alun Utara Yogyakarta</p>
                        </div>
                        <div class="detail-item">
                            <strong>Sejarah</strong>
                            <p>Dimulai sejak Sultan Hamengkubuwono I</p>
                        </div>
                    </div>
                `,
                tags: ["Tradisi", "Keraton", "Yogyakarta"]
            }
        },
        {
            id: 30,
            title: "Tari Bedhaya - Jawa Tengah",
            description: "Tari sakral keraton yang dibawakan oleh sembilan penari wanita.",
            category: "tarian",
            region: "jawa",
            position: { lat: -7.5755, lng: 110.8243 },
            color: "#3498db",
            icon: "fas fa-user-circle",
            article: {
                title: "Tari Bedhaya - Tari Sakral Keraton Jawa",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUEGT8lZc_2oVV3BY4fCRagSTbKPJsBRHf2A&s",
                content: `
                    <p>Tari Bedhaya adalah tarian sakral yang berasal dari Keraton Surakarta dan Yogyakarta, dibawakan oleh sembilan penari wanita dengan gerakan yang anggun dan penuh makna.</p>
                    
                    <h3>Sejarah dan Makna</h3>
                    <p>Tari Bedhaya pertama kali diciptakan pada masa Sultan Agung Hanyakrakusuma (1613-1645) untuk menyambut tamu kehormatan dan upacara kerajaan. Tarian ini dianggap sebagai tarian tertinggi dalam hirarki tari Jawa.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Jumlah Penari</strong>
                            <p>9 orang (tidak boleh kurang/lebih)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Durasi Tari</strong>
                            <p>60-90 menit (tanpa henti)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Musik Pengiring</strong>
                            <p>Gamelan Jawa lengkap dengan vokal sinden</p>
                        </div>
                        <div class="detail-item">
                            <strong>Status</strong>
                            <p>Tarian sakral keraton</p>
                        </div>
                    </div>
                    
                    <h3>Filosofi dan Simbolisme</h3>
                    <p>Sembilan penari melambangkan:</p>
                    <ul>
                        <li>Sembilan arah mata angin (8 arah + pusat)</li>
                        <li>Sembilan lubang dalam tubuh manusia (nawa sanga)</li>
                        <li>Sembilan wali (Wali Songo) yang menyebarkan Islam di Jawa</li>
                        <li>Sembilan unsur alam semesta</li>
                    </ul>
                    
                    <h3>Gerakan dan Kostum</h3>
                    <p>Gerakan Bedhaya sangat halus, lambat, dan terukur. Kostum penari berupa dodot (kain panjang), kemben (korset), dan sanggul besar dengan hiasan bunga melati dan mawar. Makeup minimalis untuk menonjolkan keanggunan alami.</p>
                    
                    <h3>Jenis-jenis Bedhaya</h3>
                    <p>Terdapat beberapa jenis Bedhaya, antara lain:</p>
                    <ul>
                        <li><strong>Bedhaya Ketawang</strong>: Tarian tertinggi, hanya ditampilkan sekali setahun</li>
                        <li><strong>Bedhaya Semang</strong>: Mengisahkan pertempuran</li>
                        <li><strong>Bedhaya Pangkur</strong>: Tarian untuk upacara tertentu</li>
                        <li><strong>Bedhaya Duradasih</strong>: Mengisahkan cinta dan pengorbanan</li>
                    </ul>
                `,
                tags: ["Tarian", "Keraton", "Jawa"]
            }
        },

        // ===== BALI & NUSA TENGGARA =====
        {
            id: 11,
            title: "Ayam Betutu - Bali",
            description: "Masakan ayam utuh yang dibumbui dan dibungkus daun pisang.",
            category: "kuliner",
            region: "bali",
            position: { lat: -8.4095, lng: 115.1889 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Ayam Betutu - Kuliner Upacara Bali",
                image: "https://asset.kompas.com/crops/C2TRlHko0AtAdthA0R_HbXG4L-s=/0x0:1000x667/750x500/data/photo/2022/03/16/62317090c4323.jpg",
                content: `
                    <p>Ayam Betutu adalah masakan khas Bali berupa ayam utuh yang dibumbui dengan rempah khas Bali dan dibungkus daun pisang, lalu dimasak dalam waktu lama.</p>
                    
                    <h3>Sejarah dan Makna</h3>
                    <p>Ayam Betutu awalnya dibuat untuk upacara adat dan persembahan di pura. Kini menjadi hidangan istimewa untuk tamu kehormatan.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Ayam kampung, base genep (bumbu Bali)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Waktu Masak</strong>
                            <p>6-8 jam dengan api kecil</p>
                        </div>
                        <div class="detail-item">
                            <strong>Ciri Khas</strong>
                            <p>Pedas, gurih, aroma rempah kuat</p>
                        </div>
                        <div class="detail-item">
                            <strong>Sajian Khas</strong>
                            <p>Upacara adat, pernikahan, hari raya</p>
                        </div>
                    </div>
                    
                    <h3>Proses Pembuatan</h3>
                    <p>Ayam dibumbui dengan base genep (campuran 40+ rempah), dibungkus daun pisang, lalu dibakar atau dikukus dalam waktu lama hingga empuk dan bumbu meresap.</p>
                `,
                tags: ["Kuliner", "Bali", "Upacara"]
            }
        },
        {
            id: 12,
            title: "Lawar - Bali & Nusa Tenggara",
            description: "Salad tradisional Bali yang terbuat dari sayuran dan daging cincang.",
            category: "kuliner",
            region: "bali",
            position: { lat: -8.3405, lng: 115.0920 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Lawar - Kuliner Komunal Bali",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5xIUAaxNbz_DXu9yHD-1kmy4Hk2-ChsHpNA&s",
                content: `
                    <p>Lawar adalah hidangan tradisional Bali berupa campuran sayuran, daging, dan kelapa parut yang dibumbui dengan berbagai rempah.</p>
                    
                    <h3>Jenis-jenis Lawar</h3>
                    <ul>
                        <li><strong>Lawar Merah</strong>: Menggunakan darah segar ayam/babi</li>
                        <li><strong>Lawar Putih</strong>: Tanpa darah, lebih ringan</li>
                        <li><strong>Lawar Nangka</strong>: Menggunakan nangka muda</li>
                        <li><strong>Lawar Kacang</strong>: Menggunakan kacang panjang</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Sayuran, daging, kelapa, rempah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Waktu Penyajian</strong>
                            <p>Upacara adat dan hari raya besar</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi Sosial</strong>
                            <p>Pengikat hubungan gotong royong</p>
                        </div>
                        <div class="detail-item">
                            <strong>Daerah Asal</strong>
                            <p>Bali, Lombok, Sumbawa</p>
                        </div>
                    </div>
                    
                    <h3>Makna Filosofis</h3>
                    <p>Lawar melambangkan kerja sama dan kebersamaan. Proses pembuatannya melibatkan banyak orang dengan pembagian tugas yang jelas.</p>
                `,
                tags: ["Kuliner", "Bali", "Nusa Tenggara"]
            }
        },
        {
            id: 13,
            title: "Gamelan Gong Kebyar - Bali",
            description: "Ensambel gamelan Bali dengan tempo cepat dan dinamis.",
            category: "musik",
            region: "bali",
            position: { lat: -8.5069, lng: 115.2625 },
            color: "#2ecc71",
            icon: "fas fa-music",
            article: {
                title: "Gong Kebyar - Orkestra Dinamis Bali",
                image: "https://adhiwiguna.wordpress.com/wp-content/uploads/2014/11/gong-kebyar1.jpg",
                content: `
                    <p>Gong Kebyar adalah jenis gamelan Bali yang muncul pada awal abad ke-20, dikenal dengan tempo cepat, perubahan dinamik mendadak, dan irama kompleks.</p>
                    
                    <h3>Ciri Khas Gong Kebyar</h3>
                    <ul>
                        <li>Tempo cepat dan dinamis</li>
                        <li>Perubahan tempo mendadak (angsel)</li>
                        <li>Teknik kotekan (interlocking)</li>
                        <li>Komposisi yang kompleks</li>
                        <li>Pengiring tari kreasi baru</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Muncul</strong>
                            <p>Awal abad ke-20 (1915)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Daerah Asal</strong>
                            <p>Buleleng, Bali Utara</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Lomba gamelan, upacara, hiburan</p>
                        </div>
                        <div class="detail-item">
                            <strong>UNESCO</strong>
                            <p>Warisan Budaya Tak Benda</p>
                        </div>
                    </div>
                    
                    <h3>Instrumen Utama</h3>
                    <p>Gong kebyar terdiri dari gangsa, reyong, trompong, kendang, ceng-ceng, suling, dan gong. Setiap instrumen memiliki fungsi khusus dalam menghasilkan harmoni yang kompleks.</p>
                `,
                tags: ["Musik", "Gamelan", "Bali"]
            }
        },

        // ===== KALIMANTAN =====
        {
            id: 14,
            title: "Kepiting Soka - Kalimantan",
            description: "Kepiting lunak khas Kalimantan yang bisa dimakan seluruhnya.",
            category: "kuliner",
            region: "kalimantan",
            position: { lat: -3.3194, lng: 114.5914 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Kepiting Soka - Keunikan Kuliner Kalimantan",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3FD-kWaEpehaS_Oei3_cZzw_AyTR_O8hDtA&s",
                content: `
                    <p>Kepiting Soka adalah kepiting yang sedang mengalami proses ganti kulit (molting) sehingga seluruh tubuhnya lunak dan dapat dimakan.</p>
                    
                    <h3>Ciri Khas</h3>
                    <ul>
                        <li>Seluruh tubuh lunak dan dapat dimakan</li>
                        <li>Rasa yang gurih dan lembut</li>
                        <li>Kaya kalsium dari kulit yang lunak</li>
                        <li>Musiman, sulit didapat</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Jenis Kepiting</strong>
                            <p>Kepiting bakau (Scylla spp.)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Musim Panen</strong>
                            <p>Musim hujan (Oktober-Maret)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Harga</strong>
                            <p>Relatif mahal karena langka</p>
                        </div>
                        <div class="detail-item">
                            <strong>Daerah Produksi</strong>
                            <p>Delta Mahakam, Kalimantan Timur</p>
                        </div>
                    </div>
                    
                    <h3>Cara Menikmati</h3>
                    <p>Kepiting soka biasanya digoreng kering dengan bumbu sederhana atau dimasak saus asam manis. Karena seluruh tubuhnya bisa dimakan, kepiting ini tidak perlu dikupas.</p>
                `,
                tags: ["Kuliner", "Kalimantan", "Seafood"]
            }
        },
        {
            id: 15,
            title: "Busana Adat Dayak - Kalimantan",
            description: "Pakaian tradisional Dayak dengan manik-manik dan bulu burung.",
            category: "pakaian",
            region: "kalimantan",
            position: { lat: 0.5000, lng: 117.1500 },
            color: "#9b59b6",
            icon: "fas fa-tshirt",
            article: {
                title: "Busana Adat Dayak - Simbol Status dan Keberanian",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdXz_ziylGUoEQFps1JsG8y4r8HcpBWWvjTg&s",
                content: `
                    <p>Busana adat Dayak merupakan pakaian tradisional yang kaya akan simbol dan makna, terbuat dari bahan alam dengan ornamen yang rumit.</p>
                    
                    <h3>Komponen Busana Dayak</h3>
                    <ul>
                        <li><strong>Ta'a</strong>: Pakaian wanita dengan kain sarung</li>
                        <li><strong>Sapei Sapaq</strong>: Pakaian pria dengan cawat</li>
                        <li><strong>Bulang Kuurung</strong>: Penutup kepala dengan bulu burung</li>
                        <li><strong>Kalung Manik</strong>: Kalung dari manik-manik warna-warni</li>
                        <li><strong>Mandau</strong>: Parang tradisional sebagai aksesori</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Kulit kayu, manik-manik, bulu burung</p>
                        </div>
                        <div class="detail-item">
                            <strong>Warna Dominan</strong>
                            <p>Merah, hitam, putih, kuning</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Upacara adat, pernikahan, penyambutan</p>
                        </div>
                        <div class="detail-item">
                            <strong>Simbol</strong>
                            <p>Status sosial, keberanian, kedewasaan</p>
                        </div>
                    </div>
                    
                    <h3>Makna Simbolis</h3>
                    <p>Setiap ornamen memiliki makna: bulu burung enggang melambangkan kebijaksanaan, manik-manik merah simbol keberanian, dan ukiran naga simbol kekuatan alam.</p>
                `,
                tags: ["Pakaian Adat", "Dayak", "Kalimantan"]
            }
        },
        {
            id: 16,
            title: "Sape - Kalimantan Timur",
            description: "Alat musik petik tradisional suku Dayak.",
            category: "musik",
            region: "kalimantan",
            position: { lat: 0.5167, lng: 117.0833 },
            color: "#2ecc71",
            icon: "fas fa-music",
            article: {
                title: "Sape - Gitar Tradisional Dayak",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6PEzg4sg_0tLOGRrHqLgVos1EBvzNAuVq3w&s",
                content: `
                    <p>Sape adalah alat musik petik tradisional suku Dayak di Kalimantan Timur yang terbuat dari kayu pilihan dengan ukiran khas.</p>
                    
                    <h3>Ciri Khas Sape</h3>
                    <ul>
                        <li>Badan terbuat dari kayu keras (meranti, kapur)</li>
                        <li>Biasanya memiliki 3-4 senar</li>
                        <li>Diukir dengan motif khas Dayak (naga, enggang)</li>
                        <li>Digunakan dalam berbagai upacara adat</li>
                        <li>Bunyi yang khas dan mendayu-dayu</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Jenis</strong>
                            <p>Sape' kayaan, sape' kelunan</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Hiburan, pengiring tari, upacara</p>
                        </div>
                        <div class="detail-item">
                            <strong>Teknik Bermain</strong>
                            <p>Dipetik dengan jari, tanpa plektrum</p>
                        </div>
                        <div class="detail-item">
                            <strong>Repertoar</strong>
                            <p>Lagu cinta, epik, musik penyembuhan</p>
                        </div>
                    </div>
                    
                    <h3>Sejarah dan Perkembangan</h3>
                    <p>Sape awalnya hanya memiliki 2 senar dan digunakan untuk musik ritual. Kini berkembang dengan 4 senar dan digunakan dalam berbagai genre musik kontemporer.</p>
                `,
                tags: ["Musik", "Dayak", "Kalimantan"]
            }
        },
        {
            id: 17,
            title: "Rumah Betang - Kalimantan",
            description: "Rumah panjang adat Dayak untuk beberapa keluarga.",
            category: "rumah",
            region: "kalimantan",
            position: { lat: -0.0333, lng: 114.5833 },
            color: "#1abc9c",
            icon: "fas fa-home",
            article: {
                title: "Rumah Betang - Simbol Kebersamaan Suku Dayak",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWWdLEf0PY14b1NSyGT6GafqhWtHsMzwBOGA&s",
                content: `
                    <p>Rumah Betang adalah rumah tradisional suku Dayak di Kalimantan yang berbentuk rumah panjang untuk menampung beberapa keluarga sekaligus.</p>
                    
                    <h3>Karakteristik Rumah Betang</h3>
                    <ul>
                        <li>Panjang bisa mencapai 150 meter</li>
                        <li>Tinggi 3-5 meter dari tanah (rumah panggung)</li>
                        <li>Atap dari sirap atau daun rumbia</li>
                        <li>Tangga dari kayu bulat (hanya satu untuk seluruh rumah)</li>
                        <li>Terbuat dari kayu ulin (kayu besi) yang tahan lama</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Kapasitas</strong>
                            <p>100-150 orang (beberapa keluarga)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Tempat tinggal bersama, pertahanan</p>
                        </div>
                        <div class="detail-item">
                            <strong>Sistem Sosial</strong>
                            <p>Demokrasi musyawarah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Status</strong>
                            <p>Warisan Budaya Indonesia</p>
                        </div>
                    </div>
                    
                    <h3>Zonasi Ruang</h3>
                    <p>Rumah Betang memiliki pembagian ruang: bagian depan untuk menerima tamu, tengah untuk ruang keluarga, belakang untuk dapur dan ruang privat. Loteng digunakan untuk menyimpan hasil panen.</p>
                `,
                tags: ["Rumah Adat", "Dayak", "Kalimantan"]
            }
        },
        {
            id: 18,
            title: "Tiwah - Kalimantan Tengah",
            description: "Upacara pengantaran tulang belulang ke sandung.",
            category: "adat",
            region: "kalimantan",
            position: { lat: -2.2083, lng: 113.9167 },
            color: "#f39c12",
            icon: "fas fa-landmark",
            article: {
                title: "Tiwah - Upacara Kematian Agung Dayak",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPBC429xKexDi2Dm-drfkDyMf2T0Cy60nZeg&s",
                content: `
                    <p>Tiwah adalah upacara adat kematian terbesar suku Dayak Ngaju di Kalimantan Tengah untuk mengantarkan roh leluhur ke alam baka.</p>
                    
                    <h3>Tahapan Upacara Tiwah</h3>
                    <ul>
                        <li><strong>Manajah</strong>: Penggalian tulang dari kuburan</li>
                        <li><strong>Marombak</strong>: Pembersihan tulang</li>
                        <li><strong>Mangantung</strong>: Pengantaran ke sandung (rumah kecil)</li>
                        <li><strong>Manyanggar</strong>: Penyembelihan hewan kurban</li>
                        <li><strong>Marabia</strong>: Pesta selama 7-40 hari</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Durasi</strong>
                            <p>7-40 hari (tergantung kemampuan)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Biaya</strong>
                            <p>Puluhan hingga ratusan juta rupiah</li>
                        </div>
                        <div class="detail-item">
                            <strong>Hewan Kurban</strong>
                            <p>Kerbau, babi, ayam</p>
                        </div>
                        <div class="detail-item">
                            <strong>Makna</strong>
                            <p>Pemurnian roh, pelestarian adat</p>
                        </div>
                    </div>
                    
                    <h3>Filosofi Tiwah</h3>
                    <p>Tiwah bukan sekadar upacara kematian, melainkan perjalanan spiritual untuk mengantarkan roh ke Lewu Tatau (surga) sekaligus mempererat hubungan antar keluarga dan masyarakat.</p>
                `,
                tags: ["Tradisi", "Dayak", "Upacara"]
            }
        },
        {
            id: 31,
            title: "Tari Gantar - Kalimantan Timur",
            description: "Tarian penyambutan khas Dayak dengan tongkat dan tempayan.",
            category: "tarian",
            region: "kalimantan",
            position: { lat: 0.5167, lng: 116.2833 },
            color: "#3498db",
            icon: "fas fa-user-circle",
            article: {
                title: "Tari Gantar - Tarian Penyambutan Suku Dayak",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdXqXzv0d17yMaKU1uKEDH6Yf19uPIWTWrmA&s",
                content: `
                    <p>Tari Gantar adalah tarian tradisional suku Dayak di Kalimantan Timur yang digunakan untuk menyambut tamu kehormatan, dengan properti utama berupa tongkat (gantar) dan tempayan (lesung).</p>
                    
                    <h3>Sejarah dan Asal-usul</h3>
                    <p>Tari Gantar berasal dari upacara adat syukur panen padi masyarakat Dayak. Awalnya tarian ini dilakukan sebagai bentuk ucapan syukur kepada dewa padi (Dewi Sri) atas hasil panen yang melimpah.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Asal Daerah</strong>
                            <p>Suku Dayak Tunjung dan Benuaq, Kalimantan Timur</p>
                        </div>
                        <div class="detail-item">
                            <strong>Jumlah Penari</strong>
                            <p>Biasanya berkelompok (3-10 penari)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Musik Pengiring</strong>
                            <p>Sape, gendang, dan alat musik tradisional Dayak</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi Utama</strong>
                            <p>Penyambutan tamu, upacara adat, perayaan</p>
                        </div>
                    </div>
                    
                    <h3>Gerakan dan Properti</h3>
                    <p>Tari Gantar memiliki dua jenis properti utama:</p>
                    <ul>
                        <li><strong>Gantar Rayatn</strong>: Menggunakan tongkat panjang (2-3 meter) yang dipukulkan ke lantai</li>
                        <li><strong>Gantar Senak/Gantar Kusak</strong>: Menggunakan tongkat pendek dan tempayan berisi beras</li>
                    </ul>
                    
                    <h3>Makna Simbolis</h3>
                    <p>Setiap gerakan dan properti memiliki makna mendalam:</p>
                    <ul>
                        <li><strong>Tongkat (gantar)</strong>: Melambangkan alat untuk menanam padi</li>
                        <li><strong>Tempayan berisi beras</strong>: Simbol kemakmuran dan hasil panen</li>
                        <li><strong>Gerakan memukul tongkat</strong>: Proses menumbuk padi</li>
                        <li><strong>Gerakan mengayun tempayan</strong>: Menabur benih padi</li>
                        <li><strong>Langkah kaki yang khas</strong>: Meniru gerakan menanam padi di ladang</li>
                    </ul>
                    
                    <h3>Kostum dan Tata Rias</h3>
                    <p>Penari Tari Gantar menggunakan busana tradisional Dayak yang khas:</p>
                    <ul>
                        <li>Ta'a untuk penari wanita (kain sarung dan hiasan kepala)</li>
                        <li>Sapei sapaq untuk penari pria (cawat dan aksesori)</li>
                        <li>Hiasan kepala dari bulu burung enggang</li>
                        <li>Kalung dan gelang dari manik-manik dan gigi binatang</li>
                        <li>Tato tradisional Dayak (biasanya dilukis)</li>
                    </ul>
                    
                    <h3>Jenis-jenis Tari Gantar</h3>
                    <p>Terdapat beberapa variasi Tari Gantar:</p>
                    <ul>
                        <li><strong>Gantar Rayatn</strong>: Versi lengkap dengan tongkat panjang</li>
                        <li><strong>Gantar Senak</strong>: Versi lebih sederhana untuk penyambutan</li>
                        <li><strong>Gantar Kusak</strong>: Versi dengan gerakan lebih dinamis</li>
                        <li><strong>Gantar Dadas</strong>: Versi untuk upacara tertentu</li>
                    </ul>
                    
                    <h3>Perkembangan dan Pelestarian</h3>
                    <p>Saat ini Tari Gantar tidak hanya ditampilkan dalam upacara adat, tetapi juga menjadi bagian penting dalam berbagai acara:</p>
                    <ul>
                        <li>Penyambutan tamu negara dan pejabat</li>
                        <li>Festival budaya daerah dan nasional</li>
                        <li>Pertunjukan seni di sekolah dan universitas</li>
                        <li>Atraksi wisata budaya di Kalimantan Timur</li>
                    </ul>
                    <p>Tarian ini terus dilestarikan melalui pendidikan formal dan non-formal, serta menjadi kebanggaan identitas budaya masyarakat Dayak.</p>
                `,
                tags: ["Tarian", "Dayak", "Kalimantan"]
            }
        },

        // ===== SULAWESI =====
        {
            id: 19,
            title: "Coto Makassar - Sulawesi",
            description: "Sup daging sapi khas Makassar dengan bumbu kacang.",
            category: "kuliner",
            region: "sulawesi",
            position: { lat: -5.1477, lng: 119.4327 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Coto Makassar - Kuliner Legendaris Sulawesi",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo_i7ERE222DPdpY_PbVldD2Y9u8GDw_mORw&s",
                content: `
                    <p>Coto Makassar adalah sup daging sapi khas Makassar yang dimasak dengan bumbu kacang dan rempah-rempah khas, disajikan dengan ketupat atau burasa.</p>
                    
                    <h3>Sejarah Coto Makassar</h3>
                    <p>Coto Makassar telah ada sejak abad ke-16 dan menjadi makanan favorit Raja Gowa. Awalnya hanya disajikan untuk kalangan bangsawan dan upacara kerajaan.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Daging sapi, jeroan, kacang tanah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Pelengkap</strong>
                            <p>Burasa, ketupat, bawang goreng</p>
                        </div>
                        <div class="detail-item">
                            <strong>Rasa Dominan</strong>
                            <p>Gurih, pedas, kaya rempah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Daerah Asal</strong>
                            <p>Makassar, Sulawesi Selatan</p>
                        </div>
                    </div>
                    
                    <h3>Proses Pembuatan</h3>
                    <p>Daging dan jeroan direbus lama dengan rempah dasar, kemudian ditambahkan bumbu halus dari kacang tanah sangrai. Dimasak hingga kuah mengental dan bumbu meresap sempurna.</p>
                `,
                tags: ["Kuliner", "Sulawesi", "Makassar"]
            }
        },
        {
            id: 20,
            title: "Baju Bodo - Sulawesi Selatan",
            description: "Pakaian adat Bugis-Makassar dengan lengan pendek.",
            category: "pakaian",
            region: "sulawesi",
            position: { lat: -5.1333, lng: 119.4167 },
            color: "#9b59b6",
            icon: "fas fa-tshirt",
            article: {
                title: "Baju Bodo - Busana Tradisional Bugis-Makassar",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4XzV9ll8XxOT7ypzSqX001-UsxsHanIen7w&s",
                content: `
                    <p>Baju Bodo adalah pakaian tradisional wanita Bugis-Makassar yang terkenal dengan potongan sederhana, lengan pendek, dan warna-warna cerah yang memiliki makna khusus.</p>
                    
                    <h3>Makna Warna Baju Bodo</h3>
                    <ul>
                        <li><strong>Merah</strong>: Gadis remaja (12-14 tahun)</li>
                        <li><strong>Hijau</strong>: Gadis usia menikah (17-25 tahun)</li>
                        <li><strong>Ungu</strong>: Janda</li>
                        <li><strong>Putih</strong>: Dukun atau ahli agama</li>
                        <li><strong>Hitam</strong>: Perempuan tua</li>
                        <li><strong>Kuning</strong>: Bangsawan</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan</strong>
                            <p>Kain muslin tipis (dulu), sekarang sutra</p>
                        </div>
                        <div class="detail-item">
                            <strong>Potongan</strong>
                            <p>Persegi panjang, lengan pendek</p>
                        </div>
                        <div class="detail-item">
                            <strong>Aksesori</strong>
                            <p>Konde, anting, kalung, selendang</p>
                        </div>
                        <div class="detail-item">
                            <strong>Status</strong>
                            <p>Warisan Budaya Tak Benda</p>
                        </div>
                    </div>
                    
                    <h3>Sejarah dan Perkembangan</h3>
                    <p>Awalnya baju bodo terbuat dari kain muslin tipis impor dari India. Kini berkembang dengan berbagai bahan dan model, namun tetap mempertahankan ciri khas lengan pendek dan warna simbolis.</p>
                `,
                tags: ["Pakaian Adat", "Bugis", "Sulawesi"]
            }
        },
        {
            id: 21,
            title: "Kolintang - Sulawesi Utara",
            description: "Alat musik pukul kayu khas Minahasa.",
            category: "musik",
            region: "sulawesi",
            position: { lat: 1.4748, lng: 124.8421 },
            color: "#2ecc71",
            icon: "fas fa-music",
            article: {
                title: "Kolintang - Orkestra Kayu Minahasa",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFdPHGdQXlSwY_aHGasmT4x1K2Sdogq2vkxA&s",
                content: `
                    <p>Kolintang adalah alat musik tradisional Minahasa, Sulawesi Utara, yang terdiri dari bilah-bilah kayu yang disusun dan dipukul dengan stik.</p>
                    
                    <h3>Sejarah Kolintang</h3>
                    <p>Kolintang berasal dari kata "tong" (suara) dan "ting" (nada tinggi). Menurut legenda, kolintang terinspirasi dari bunyi kayu yang dipukul oleh seorang pemuda untuk menghibur kekasihnya.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan</strong>
                            <p>Kayu telur, bandaran, wenang</p>
                        </div>
                        <div class="detail-item">
                            <strong>Jumlah Bilah</strong>
                            <p>18-24 bilah (3 oktaf)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Upacara adat, hiburan, gereja</p>
                        </div>
                        <div class="detail-item">
                            <strong>Perkembangan</strong>
                            <p>Dari 2 oktaf menjadi 3,5 oktaf</p>
                        </div>
                    </div>
                    
                    <h3>Jenis-jenis Kolintang</h3>
                    <p>Ensambel kolintang modern terdiri dari: melodi (inderung), pengiring (celah/celler), bass (loway), dan perkusi (karua). Setiap jenis memiliki fungsi harmonis yang berbeda.</p>
                `,
                tags: ["Musik", "Minahasa", "Sulawesi"]
            }
        },
        {
            id: 22,
            title: "Rumah Tongkonan - Sulawesi Selatan",
            description: "Rumah adat Toraja dengan atap melengkung seperti perahu.",
            category: "rumah",
            region: "sulawesi",
            position: { lat: -3.0972, lng: 119.8667 },
            color: "#1abc9c",
            icon: "fas fa-home",
            article: {
                title: "Tongkonan - Rumah Adat Toraja yang Megah",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxXHvcMsMEpo31ukTU6cGPKJM34IXlVdDX0A&s",
                content: `
                    <p>Tongkonan adalah rumah tradisional suku Toraja di Sulawesi Selatan dengan atap melengkung seperti perahu, kaya akan ukiran dan simbol status sosial.</p>
                    
                    <h3>Ciri Khas Tongkonan</h3>
                    <ul>
                        <li>Atap melengkung seperti perahu (lontong)</li>
                        <li>Tiang penyangga yang banyak</li>
                        <li>Ukiran warna-warni dengan simbol tertentu</li>
                        <li>Tanduk kerbau di depan rumah (penanda status)</li>
                        <li>Menghadap utara (arah leluhur)</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Atap</strong>
                            <p>Bambu dibelah, ijuk, sekarang seng</p>
                        </div>
                        <div class="detail-item">
                            <strong>Warna Ukiran</strong>
                            <p>Hitam (kematian), merah (kehidupan), kuning (berkah)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Tempat tinggal, upacara adat, simbol marga</p>
                        </div>
                        <div class="detail-item">
                            <strong>UNESCO</strong>
                            <p>Warisan Budaya Dunia (proses)</p>
                        </div>
                    </div>
                    
                    <h3>Struktur dan Makna</h3>
                    <p>Tongkonan terbagi tiga bagian: utara (ruang keluarga), tengah (ruang tidur), selatan (dapur). Setiap bagian memiliki makna kosmologis dan aturan penggunaan yang ketat.</p>
                `,
                tags: ["Rumah Adat", "Toraja", "Sulawesi"]
            }
        },
        {
            id: 23,
            title: "Rambu Solo' - Sulawesi Selatan",
            description: "Upacara kematian megah suku Toraja.",
            category: "adat",
            region: "sulawesi",
            position: { lat: -3.1000, lng: 119.8500 },
            color: "#f39c12",
            icon: "fas fa-landmark",
            article: {
                title: "Rambu Solo' - Upacara Kematian Toraja",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTfbGc37VrFWi-KRGTv4X9aDt1k629MBXoDg&s",
                content: `
                    <p>Rambu Solo' adalah upacara kematian suku Toraja yang megah dan rumit, bertujuan mengantarkan arwah ke puya (alam baka) dengan layak.</p>
                    
                    <h3>Tahapan Rambu Solo'</h3>
                    <ul>
                        <li><strong>Ma'palambi</strong>: Persiapan dan ritual awal</li>
                        <li><strong>Ma'palao</strong>: Pembacaan sejarah leluhur</li>
                        <li><strong>Ma'pakandean</strong>: Penyembelihan hewan kurban</li>
                        <li><strong>Ma'parampo</strong>: Arak-arakan jenazah</li>
                        <li><strong>Ma'tundan</strong>: Penguburan di liang batu</li>
                        <li><strong>Ma'nene'</strong>: Ritual penggantian pakaian jenazah</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Durasi</strong>
                            <p>3 hari - 2 minggu</p>
                        </div>
                        <div class="detail-item">
                            <strong>Hewan Kurban</strong>
                            <p>Kerbau, babi, ayam (jumlah menunjukkan status)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Biaya</strong>
                            <p>Ratusan juta hingga miliaran rupiah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Makna</strong>
                            <p>Penghormatan terakhir, status sosial</p>
                        </div>
                    </div>
                    
                    <h3>Filosofi dan Nilai Budaya</h3>
                    <p>Rambu Solo' bukan sekadar upacara kematian, melainkan investasi spiritual untuk memastikan arwah sampai ke alam baka dengan layak dan menjaga hubungan dengan leluhur.</p>
                `,
                tags: ["Tradisi", "Toraja", "Upacara"]
            }
        },
        {
            id: 32,
            title: "Tari Pakarena - Sulawesi Selatan",
            description: "Tarian tradisional Makassar dengan gerakan lemah gemulai.",
            category: "tarian",
            region: "sulawesi",
            position: { lat: -5.1600, lng: 119.4300 },
            color: "#3498db",
            icon: "fas fa-user-circle",
            article: {
                title: "Tari Pakarena - Keanggunan dalam Gerakan Melingkar",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuHgLk42TfbItYNVBSzmEiwLs8DcXet5xP3w&s",
                content: `
                    <p>Tari Pakarena adalah tarian tradisional suku Makassar di Sulawesi Selatan yang dikenal dengan gerakan lemah gemulai, anggun, dan penuh makna filosofis.</p>
                    
                    <h3>Sejarah dan Asal-usul</h3>
                    <p>Tari Pakarena berasal dari Kerajaan Gowa pada abad ke-17. Menurut legenda, tarian ini terinspirasi dari gerakan bidadari yang turun dari langit untuk menghibur manusia di bumi.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Asal Daerah</strong>
                            <p>Gowa, Sulawesi Selatan</p>
                        </div>
                        <div class="detail-item">
                            <strong>Jumlah Penari</strong>
                            <p>Biasanya 4-7 penari wanita</p>
                        </div>
                        <div class="detail-item">
                            <strong>Musik Pengiring</strong>
                            <p>Gandrang dan puik-puik (alat musik tradisional)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Durasi</strong>
                            <p>15-30 menit</p>
                        </div>
                    </div>
                    
                    <h3>Ciri Khas Gerakan</h3>
                    <p>Tari Pakarena memiliki karakteristik gerakan yang unik:</p>
                    <ul>
                        <li><strong>Gerakan melingkar</strong>: Selalu bergerak ke kanan (searah jarum jam)</li>
                        <li><strong>Gerakan tangan</strong>: Fleksibel dan lembut seperti ombak</li>
                        <li><strong>Gerakan kaki</strong>: Langkah kecil dan tertutup</li>
                        <li><strong>Gerakan kepala</strong>: Mengangguk lembut mengikuti irama</li>
                        <li><strong>Ekspresi wajah</strong>: Tenang, teduh, dan penuh penghayatan</li>
                    </ul>
                    
                    <h3>Makna Filosofis</h3>
                    <p>Setiap gerakan dalam Tari Pakarena mengandung makna mendalam:</p>
                    <ul>
                        <li><strong>Gerakan melingkar ke kanan</strong>: Mengikuti perputaran matahari dan siklus kehidupan</li>
                        <li><strong>Gerakan tangan ke atas</strong>: Permohonan kepada Sang Pencipta</li>
                        <li><strong>Gerakan tangan ke bawah</strong>: Keterikatan dengan bumi dan alam</li>
                        <li><strong>Gerakan membuka dan menutup kipas</strong>: Siklus kehidupan dan kematian</li>
                        <li><strong>Tempo yang konstan</strong>: Kesabaran dan ketabahan dalam menghadapi hidup</li>
                    </ul>
                    
                    <h3>Kostum dan Properti</h3>
                    <p>Penari Pakarena menggunakan busana tradisional yang sangat indah:</p>
                    <ul>
                        <li>Baju bodo atau baju labbu (baju longgar berlengan lebar)</li>
                        <li>Sarung sutra bermotif khas Makassar</li>
                        <li>Selendang songket yang disampirkan di bahu</li>
                        <li>Kipas lipat (kalebbi) sebagai properti utama</li>
                        <li>Aksesori emas berupa kalung, gelang, dan anting</li>
                        <li>Sanggul tinggi dengan hiasan bunga melati</li>
                        <li>Makeup alami dengan garis mata yang tegas</li>
                    </ul>
                    
                    <h3>Jenis-jenis Tari Pakarena</h3>
                    <p>Terdapat beberapa jenis Tari Pakarena:</p>
                    <ul>
                        <li><strong>Pakarena Gowa</strong>: Versi asli dari Kerajaan Gowa</li>
                        <li><strong>Pakarena Sinjai</strong>: Dari daerah Sinjai dengan variasi gerakan</li>
                        <li><strong>Pakarena Bone</strong>: Pengaruh budaya Bugis Bone</li>
                        <li><strong>Pakarena Kontemporer</strong>: Adaptasi modern dengan elemen baru</li>
                    </ul>
                    
                    <h3>Musik Pengiring</h3>
                    <p>Tari Pakarena diiringi oleh ensambel musik tradisional yang terdiri dari:</p>
                    <ul>
                        <li><strong>Gandrang</strong>: Genderang utama pengatur irama</li>
                        <li><strong>Puik-puik</strong>: Terompet tradisional bernada tinggi</li>
                        <li><strong>Kancing</strong>: Alat musik perkusi dari logam</li>
                        <li><strong>Ana' baccing</strong>: Alat musik perkusi kecil</li>
                    </ul>
                    <p>Musik Pakarena memiliki pola irama yang khas dengan tempo yang relatif konstan namun penuh dinamika.</p>
                    
                    <h3>Konteks Pertunjukan</h3>
                    <p>Tari Pakarena biasanya ditampilkan dalam berbagai acara:</p>
                    <ul>
                        <li>Upacara adat dan penyambutan tamu kehormatan</li>
                        <li>Pernikahan adat Bugis-Makassar</li>
                        <li>Festival budaya daerah dan nasional</li>
                        <li>Penyambutan tamu negara di Sulawesi Selatan</li>
                        <li>Pertunjukan seni di sekolah dan sanggar tari</li>
                    </ul>
                    
                    <h3>Pelestarian dan Pengembangan</h3>
                    <p>Tari Pakarena terus dilestarikan melalui berbagai cara:</p>
                    <ul>
                        <li>Pendidikan formal di sekolah seni</li>
                        <li>Sanggar tari tradisional di masyarakat</li>
                        <li>Festival tahunan Tari Pakarena</li>
                        <li>Dokumentasi dan penelitian akademis</li>
                        <li>Kolaborasi dengan koreografer modern</li>
                    </ul>
                    <p>Tarian ini tidak hanya menjadi warisan budaya, tetapi juga identitas kebanggaan masyarakat Sulawesi Selatan yang terus hidup dan berkembang.</p>
                `,
                tags: ["Tarian", "Makassar", "Sulawesi"]
            }
        },

        // ===== PAPUA & MALUKU =====
        {
            id: 24,
            title: "Papeda - Papua",
            description: "Bubur sagu khas Papua yang menjadi makanan pokok.",
            category: "kuliner",
            region: "papua",
            position: { lat: -2.5333, lng: 140.7167 },
            color: "#e74c3c",
            icon: "fas fa-utensils",
            article: {
                title: "Papeda - Makanan Pokok Orang Papua",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOc92qBkw36bQ_Vl4MalkWwLK7hOd28uldfA&s",
                content: `
                    <p>Papeda adalah bubur sagu khas Papua dan Maluku yang menjadi makanan pokok masyarakat setempat, biasanya disajikan dengan ikan kuah kuning.</p>
                    
                    <h3>Cara Menyantap Papeda</h3>
                    <p>Papeda disantap dengan cara diputar menggunakan garpu kayu khusus (gata-gata), kemudian dicelupkan ke dalam kuah ikan kuning yang gurih.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan Utama</strong>
                            <p>Tepung sagu, air</p>
                        </div>
                        <div class="detail-item">
                            <strong>Tekstur</strong>
                            <p>Lengket dan transparan seperti lem</p>
                        </div>
                        <div class="detail-item">
                            <strong>Pelengkap</strong>
                            <p>Ikan kuah kuning, sayur tumis</p>
                        </div>
                        <div class="detail-item">
                            <strong>Daerah</strong>
                            <p>Papua, Maluku, sebagian Sulawesi</p>
                        </div>
                    </div>
                    
                    <h3>Proses Pembuatan</h3>
                    <p>Tepung sagu dicampur air sedikit demi sedikit sambil diaduk hingga rata, kemudian dituang ke air mendidih sambil terus diaduk cepat hingga mengental dan transparan.</p>
                `,
                tags: ["Kuliner", "Papua", "Sagu"]
            }
        },
        {
            id: 25,
            title: "Koteka - Papua",
            description: "Penutup kemaluan tradisional pria Papua.",
            category: "pakaian",
            region: "papua",
            position: { lat: -4.2699, lng: 138.0804 },
            color: "#9b59b6",
            icon: "fas fa-tshirt",
            article: {
                title: "Koteka - Busana Tradisional Pria Papua",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSqz-8h_kWCCNoGdH_gj_rLsLY1M0SYHdtzg&s",
                content: `
                    <p>Koteka adalah penutup kemaluan tradisional pria Papua yang terbuat dari labu air yang dikeringkan, memiliki makna sosial dan budaya yang dalam.</p>
                    
                    <h3>Jenis dan Makna Koteka</h3>
                    <ul>
                        <li><strong>Yali</strong>: Panjang dan lurus, untuk pria dewasa</li>
                        <li><strong>Dani</strong>: Pendek dan membulat, untuk pemuda</li>
                        <li><strong>Lani</strong>: Sedang dengan hiasan, untuk kepala suku</li>
                        <li><strong>Asmat</strong>: Diukir dengan motif totem</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan</strong>
                            <p>Labu air (Lagenaria siceraria)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Proses Pembuatan</strong>
                            <p>Dikeringkan 3-6 bulan, diukir, diwarnai</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi Sosial</strong>
                            <p>Penanda status, usia, dan suku</p>
                        </div>
                        <div class="detail-item">
                            <strong>Kondisi Modern</strong>
                            <p>Masih digunakan di pedalaman</p>
                        </div>
                    </div>
                    
                    <h3>Etika dan Makna</h3>
                    <p>Panjang dan hiasan koteka menunjukkan status sosial. Koteka tidak sekadar penutup aurat, melainkan identitas budaya dan simbol kedewasaan.</p>
                `,
                tags: ["Pakaian", "Papua", "Tradisional"]
            }
        },
        {
            id: 26,
            title: "Tifa - Papua",
            description: "Alat musik pukul berbentuk tabung khas Papua.",
            category: "musik",
            region: "papua",
            position: { lat: -3.7456, lng: 138.0800 },
            color: "#2ecc71",
            icon: "fas fa-music",
            article: {
                title: "Tifa - Genderang Tradisional Papua",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuNqZDRoqYuY2V-HiHxsCUFlK8JLa885RfWw&s",
                content: `
                    <p>Tifa adalah alat musik pukul tradisional Papua yang terbuat dari kayu yang dilubangi dan dilapisi kulit hewan, digunakan dalam berbagai upacara adat.</p>
                    
                    <h3>Jenis-jenis Tifa</h3>
                    <ul>
                        <li><strong>Tifa Jekir</strong>: Pendek, untuk ritme cepat</li>
                        <li><strong>Tifa Bas</strong>: Sedang, untuk melodi utama</li>
                        <li><strong>Tifa Potong</strong>: Panjang, untuk nada rendah</li>
                        <li><strong>Tifa Jekir Potong</strong>: Kombinasi berbagai ukuran</li>
                        <li><strong>Tifa Asmat</strong>: Diukir motif khas Asmat</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Bahan</strong>
                            <p>Kayu lenggua, kulit biawak/kangguru</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi</strong>
                            <p>Upacara adat, perang, tari, komunikasi</p>
                        </div>
                        <div class="detail-item">
                            <strong>Ornamen</strong>
                            <p>Ukiran motif khas Papua (naga, manusia, hewan)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Teknik Bermain</strong>
                            <p>Dipukul dengan tangan atau stik</p>
                        </div>
                    </div>
                    
                    <h3>Makna dan Fungsi Sosial</h3>
                    <p>Tifa bukan sekadar alat musik, melainkan alat komunikasi antar kampung, pengiring ritual penting, dan simbol persatuan masyarakat.</p>
                `,
                tags: ["Musik", "Papua", "Tradisional"]
            }
        },
        {
            id: 27,
            title: "Honai - Papua",
            description: "Rumah tradisional Papua dengan bentuk bulat dan atap jerami.",
            category: "rumah",
            region: "papua",
            position: { lat: -4.0833, lng: 138.0833 },
            color: "#1abc9c",
            icon: "fas fa-home",
            article: {
                title: "Honai - Rumah Bundar Masyarakat Pegunungan Papua",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlIQwscBolXMQFxJPKM4G6ms2wMvRvUOFNRA&s",
                content: `
                    <p>Honai adalah rumah tradisional masyarakat pegunungan Papua, khususnya suku Dani, dengan bentuk bundar, dinding kayu, dan atap jerami yang unik.</p>
                    
                    <h3>Ciri Khas Honai</h3>
                    <ul>
                        <li>Bentuk bundar dengan diameter 4-6 meter</li>
                        <li>Dinding dari papan kayu atau kulit pohon</li>
                        <li>Atap kerucut dari jerami ilalang</li>
                        <li>Tinggi 2,5-3 meter, pintu kecil merangkak</li>
                        <li>Tidak berjendela (untuk kehangatan)</li>
                        <li>Lantai tanah atau batu papan</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Fungsi Honai</strong>
                            <p>Pria (honai), wanita (ebe ai), babi (wamai)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Kapasitas</strong>
                            <p>5-10 orang tidur melingkar</p>
                        </div>
                        <div class="detail-item">
                            <strong>Konstruksi</strong>
                            <p>Tahan gempa, isolasi termal baik</p>
                        </div>
                        <div class="detail-item">
                            <strong>Filosofi</strong>
                            <p>Kesatuan, kehangatan, perlindungan</p>
                        </div>
                    </div>
                    
                    <h3>Struktur dan Makna</h3>
                    <p>Honai dibagi menjadi tiga jenis: honai untuk pria dewasa, ebe ai untuk wanita dan anak, wamai untuk ternak babi. Pembagian ini berdasarkan kepercayaan dan adat setempat.</p>
                `,
                tags: ["Rumah Adat", "Papua", "Dani"]
            }
        },
        {
            id: 28,
            title: "Festival Lembah Baliem - Papua",
            description: "Festival tahunan yang menampilkan perang-perangan suku Papua.",
            category: "adat",
            region: "papua",
            position: { lat: -3.9000, lng: 138.9500 },
            color: "#f39c12",
            icon: "fas fa-landmark",
            article: {
                title: "Festival Lembah Baliem - Simbol Perdamaian Suku Papua",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlIQwscBolXMQFxJPKM4G6ms2wMvRvUOFNRA&s",
                content: `
                    <p>Festival Lembah Baliem adalah festival tahunan di Wamena, Papua, yang menampilkan perang-perangan tradisional sebagai simbol perdamaian antar suku.</p>
                    
                    <h3>Kegiatan Utama Festival</h3>
                    <ul>
                        <li><strong>Perang-perangan (Pikon)</strong>: Simulasi perang tradisional</li>
                        <li><strong>Tari-tarian adat</strong>: Dari berbagai suku Papua</li>
                        <li><strong>Lomba bakar batu</strong>: Masak bersama tradisional</li>
                        <li><strong>Pameran kerajinan</strong>: Noken, ukiran, senjata tradisional</li>
                        <li><strong>Lomba panah</strong>: Ketepatan memanah</li>
                        <li><strong>Lomba tarik tambang</strong>: Antar suku dan desa</li>
                    </ul>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Waktu</strong>
                            <p>Agustus (bertepatan HUT RI)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Peserta</strong>
                            <p>Suku Dani, Lani, Yali (40+ kelompok)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Sejarah</strong>
                            <p>Dimulai 1989 oleh pemerintah daerah</p>
                        </div>
                        <div class="detail-item">
                            <strong>Makna</strong>
                            <p>Perdamaian, persatuan, pelestarian budaya</p>
                        </div>
                    </div>
                    
                    <h3>Filosofi Festival</h3>
                    <p>Festival ini mengubah makna perang dari konflik menjadi simbol persahabatan. Perang-perangan menunjukkan keberanian, namun diakhiri dengan perdamaian dan pesta bersama.</p>
                `,
                tags: ["Tradisi", "Papua", "Festival"]
            }
        },
        {
            id: 33,
            title: "Tari Yospan - Papua",
            description: "Tarian pergaulan khas Papua yang energik dan penuh sukacita.",
            category: "tarian",
            region: "papua",
            position: { lat: -2.5333, lng: 140.7167 },
            color: "#3498db",
            icon: "fas fa-user-circle",
            article: {
                title: "Tari Yospan - Tarian Persahabatan Masyarakat Papua",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlIQwscBolXMQFxJPKM4G6ms2wMvRvUOFNRA&s",
                content: `
                    <p>Tari Yospan adalah tarian pergaulan tradisional masyarakat Papua yang penuh energi, sukacita, dan semangat kebersamaan, sering ditampilkan dalam berbagai acara sosial.</p>
                    
                    <h3>Sejarah dan Asal-usul</h3>
                    <p>Tari Yospan berasal dari kata "Yosim" dan "Pancar", dua tarian tradisional Papua yang digabungkan. Tarian ini berkembang pada tahun 1970-an sebagai simbol persatuan dan kegembiraan masyarakat Papua.</p>
                    
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Asal Daerah</strong>
                            <p>Seluruh Papua (terutama masyarakat pesisir)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Jumlah Penari</strong>
                            <p>Tidak terbatas (bisa puluhan bahkan ratusan)</p>
                        </div>
                        <div class="detail-item">
                            <strong>Musik Pengiring</strong>
                            <p>Gitar, ukulele, tifa, dan vokal</p>
                        </div>
                        <div class="detail-item">
                            <strong>Fungsi Utama</strong>
                            <p>Pergaulan, penyambutan, perayaan</p>
                        </div>
                    </div>
                    
                    <h3>Ciri Khas Gerakan</h3>
                    <p>Tari Yospan memiliki gerakan yang khas dan mudah diikuti:</p>
                    <ul>
                        <li><strong>Gerakan melompat</strong>: Dinamis dan penuh energi</li>
                        <li><strong>Gerakan berputar</strong>: Melingkar searah jarum jam</li>
                        <li><strong>Gerakan tangan</strong>: Mengayun bebas mengikuti irama</li>
                        <li><strong>Gerakan kaki</strong>: Langkah cepat dan ringan</li>
                        <li><strong>Formasi berbaris</strong>: Barisan panjang yang bergerak bersama</li>
                        <li><strong>Interaksi antar penari</strong>: Saling bersenda gurau dan tertawa</li>
                    </ul>
                    
                    <h3>Makna dan Filosofi</h3>
                    <p>Tari Yospan mengandung nilai-nilai luhur masyarakat Papua:</p>
                    <ul>
                        <li><strong>Kebersamaan</strong>: Semua orang bisa bergabung tanpa batasan</li>
                        <li><strong>Sukacita</strong>: Ekspresi kegembiraan dan syukur</li>
                        <li><strong>Persahabatan</strong>: Mempererat hubungan antar individu dan kelompok</li>
                        <li><strong>Persatuan</strong>: Menyatukan berbagai suku dan budaya di Papua</li>
                        <li><strong>Kebebasan</strong>: Ekspresi diri yang bebas dan spontan</li>
                    </ul>
                    
                    <h3>Kostum dan Properti</h3>
                    <p>Penari Yospan menggunakan busana yang cerah dan menarik:</p>
                    <ul>
                        <li>Rok rumbai dari daun sagu atau kain warna-warni</li>
                        <li>Penutup dada dari manik-manik dan kulit kerang</li>
                        <li>Hiasan kepala dari bulu burung cendrawasih</li>
                        <li>Kalung dan gelang dari biji-bijian dan gigi binatang</li>
                        <li>Wajah terkadang dicat dengan motif tradisional</li>
                        <li>Kaki telanjang atau menggunakan sandal sederhana</li>
                    </ul>
                    
                    <h3>Musik Pengiring</h3>
                    <p>Tari Yospan diiringi oleh musik yang ceria dan menghentak:</p>
                    <ul>
                        <li><strong>Gitar dan ukulele</strong>: Memainkan akord sederhana</li>
                        <li><strong>Tifa</strong>: Memberikan irama dasar yang kuat</li>
                        <li><strong>Vokal</strong>: Nyanyian bersahut-sahutan</li>
                        <li><strong>Tepuk tangan</strong>: Penari dan penonton ikut bertepuk</li>
                        <li><strong>Teriakan sorak</strong>: "Hore! Hore!" atau "Yos! Yos!"</li>
                    </ul>
                    
                    <h3>Lirik dan Nyanyian</h3>
                    <p>Musik pengiring Tari Yospan biasanya memiliki lirik sederhana yang mudah diingat, seperti:</p>
                    <blockquote>
                        "Yospan, yospan, mari menari bersama<br>
                        Yospan, yospan, bersukacitalah bersama<br>
                        Lompat, putar, ayunkan tangan<br>
                        Bersama kita bersaudara"
                    </blockquote>
                    
                    <h3>Konteks Pertunjukan</h3>
                    <p>Tari Yospan biasanya ditampilkan dalam berbagai kesempatan:</p>
                    <ul>
                        <li>Penyambutan tamu kehormatan di bandara dan pelabuhan</li>
                        <li>Pembukaan festival budaya dan acara resmi</li>
                        <li>Perayaan hari besar nasional dan daerah</li>
                        <li>Pesta pernikahan dan syukuran masyarakat</li>
                        <li>Acara sosial di sekolah, kampus, dan komunitas</li>
                        <li>Atraksi wisata untuk pengunjung</li>
                    </ul>
                    
                    <h3>Jenis-jenis Tari Yospan</h3>
                    <p>Terdapat beberapa variasi Tari Yospan berdasarkan daerah asal:</p>
                    <ul>
                        <li><strong>Yospan Biak</strong>: Dari Biak Numfor dengan gerakan lebih dinamis</li>
                        <li><strong>Yospan Jayapura</strong>: Dari Jayapura dengan pengaruh modern</li>
                        <li><strong>Yospan Sorong</strong>: Dari Sorong dengan unsur budaya Melayu</li>
                        <li><strong>Yospan Merauke</strong>: Dari Merauke dengan pengaruh budaya Marind</li>
                    </ul>
                    
                    <h3>Nilai Pendidikan dan Sosial</h3>
                    <p>Tari Yospan memiliki nilai pendidikan yang penting:</p>
                    <ul>
                        <li><strong>Pendidikan karakter</strong>: Mengajarkan kerja sama dan toleransi</li>
                        <li><strong>Kesehatan</strong>: Sebagai bentuk olahraga yang menyenangkan</li>
                        <li><strong>Psikologis</strong>: Melepas stres dan meningkatkan kebahagiaan</li>
                        <li><strong>Sosial</strong>: Memperluas pergaulan dan jaringan sosial</li>
                        <li><strong>Budaya</strong>: Melestarikan warisan budaya leluhur</li>
                    </ul>
                    
                    <h3>Pelestarian dan Perkembangan</h3>
                    <p>Tari Yospan terus hidup dan berkembang melalui:</p>
                    <ul>
                        <li>Pengajaran di sekolah-sekolah seluruh Papua</li>
                        <li>Kompetisi tahunan antar sekolah dan daerah</li>
                        <li>Pelatihan bagi pemandu wisata dan pelaku pariwisata</li>
                        <li>Kolaborasi dengan koreografer dan musisi modern</li>
                        <li>Dokumentasi digital dan penyebaran melalui media sosial</li>
                    </ul>
                    <p>Sebagai tarian yang mudah dipelajari dan menyenangkan, Tari Yospan telah menjadi simbol identitas Papua yang inklusif, dinamis, dan penuh semangat kebersamaan.</p>
                `,
                tags: ["Tarian", "Papua", "Pergaulan"]
            }
        }
    ],

    // Artikel lengkap per pulau
    regionArticles: {
        sumatera: {
            title: "Kebudayaan Sumatera - Warisan Nusantara yang Kaya",
            image: "https://images.unsplash.com/photo-1532354058425-ba7ccc7e4a24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            content: `
                <p>Sumatera adalah pulau terbesar keenam di dunia yang memiliki keanekaragaman budaya luar biasa. Pulau ini dihuni oleh berbagai suku bangsa dengan adat istiadat, bahasa, seni, dan tradisi yang unik.</p>
                
                <h3>Suku-suku Utama di Sumatera</h3>
                <ul>
                    <li><strong>Suku Batak</strong>: Terkenal dengan rumah bolon, ulos, dan musik gondang</li>
                    <li><strong>Suku Minangkabau</strong>: Sistem matrilineal, rumah gadang, rendang</li>
                    <li><strong>Suku Melayu</strong>: Tradisi maritim, tarian zapin, seni bela diri silat</li>
                    <li><strong>Suku Aceh</strong>: Tari saman, kopi aceh, budaya Islam yang kuat</li>
                    <li><strong>Suku Lampung</strong>: Tapis, rumah nuwo sesat, cangget</li>
                </ul>
                
                <h3>Warisan Budaya Unesco</h3>
                <p>Sumatera memiliki beberapa warisan budaya UNESCO:</p>
                <ul>
                    <li>Tari Saman (2011)</li>
                    <li>Warisan Tambang Batubara Ombilin Sawahlunto (2019)</li>
                    <li>Hutan Hujan Tropis Sumatera (2004)</li>
                </ul>
                
                <h3>Kuliner Khas Sumatera</h3>
                <p>Sumatera terkenal dengan kuliner yang kaya rasa:</p>
                <ul>
                    <li><strong>Rendang</strong>: Makanan terenak di dunia versi CNN</li>
                    <li><strong>Soto Padang</strong>: Soto dengan daging khas Minang</li>
                    <li><strong>Pempek</strong>: Makanan khas Palembang dari ikan</li>
                    <li><strong>Mie Aceh</strong>: Mie pedas dengan rempah khas</li>
                    <li><strong>Bika Ambon</strong>: Kue tradisional Medan</li>
                </ul>
                
                <h3>Festival Budaya Penting</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Festival Danau Toba</strong>
                        <p>Pertunjukan budaya Batak di tepi Danau Toba</p>
                    </div>
                    <div class="detail-item">
                        <strong>Festival Tabuik</strong>
                        <p>Peringatan wafatnya cucu Nabi Muhammad di Pariaman</p>
                    </div>
                    <div class="detail-item">
                        <strong>Festival Krakatau</strong>
                        <p>Festival seni budaya di Lampung</p>
                    </div>
                    <div class="detail-item">
                        <strong>Festival Budaya Melayu</strong>
                        <p>Pertunjukan seni budaya Melayu Riau</p>
                    </div>
                </div>
            `,
            tags: ["Sumatera", "Budaya", "Tradisi", "Warisan"]
        },
        jawa: {
            title: "Kebudayaan Jawa - Pusat Peradaban Nusantara",
            image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            content: `
                <p>Jawa adalah pulau dengan populasi terpadat di Indonesia, menjadi pusat peradaban dan kebudayaan Nusantara selama berabad-abad.</p>
                
                <h3>Kerajaan-Kerajaan Besar Jawa</h3>
                <ul>
                    <li><strong>Kerajaan Mataram Kuno</strong>: Candi Borobudur dan Prambanan</li>
                    <li><strong>Kerajaan Majapahit</strong>: Kejayaan Nusantara di bawah Gajah Mada</li>
                    <li><strong>Kerajaan Demak</strong>: Pusat penyebaran Islam pertama di Jawa</li>
                    <li><strong>Kerajaan Mataram Islam</strong>: Asal-usul Keraton Surakarta dan Yogyakarta</li>
                </ul>
                
                <h3>Warisan Budaya Tak Benda</h3>
                <p>Jawa memiliki banyak warisan budaya UNESCO:</p>
                <ul>
                    <li>Wayang Kulit (2008)</li>
                    <li>Batik (2009)</li>
                    <li>Keris (2008)</li>
                    <li>Gamelan (2021)</li>
                </ul>
                
                <h3>Stratifikasi Budaya Jawa</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Bahasa Jawa</strong>
                        <p>Memiliki tiga tingkatan: ngoko, madya, krama</p>
                    </div>
                    <div class="detail-item">
                        <strong>Adat Sopan Santun</strong>
                        <p>Unggah-ungguh dalam berbicara dan bertingkah laku</p>
                    </div>
                    <div class="detail-item">
                        <strong>Kejawen</strong>
                        <p>Sistem kepercayaan dan filosofi hidup orang Jawa</p>
                    </div>
                    <div class="detail-item">
                        <strong>Pranata Mangsa</strong>
                        <p>Sistem penanggalan pertanian tradisional</p>
                    </div>
                </div>
            `,
            tags: ["Jawa", "Budaya", "Keraton", "Tradisi"]
        },
        bali: {
            title: "Kebudayaan Bali - Pulau Dewata yang Memesona",
            image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            content: `
                <p>Bali dikenal sebagai Pulau Dewata dengan budaya Hindu yang kental, seni yang berkembang pesat, dan upacara adat yang megah.</p>
                
                <h3>Sistem Keagamaan Bali</h3>
                <ul>
                    <li><strong>Tri Hita Karana</strong>: Harmoni antara manusia, Tuhan, dan alam</li>
                    <li><strong>Kahyangan Tiga</strong>: Tiga pura utama di setiap desa</li>
                    <li><strong>Hari Raya Galungan dan Kuningan</strong>: Kemenangan dharma melawan adharma</li>
                    <li><strong>Nyepi</strong>: Hari raya keheningan dan introspeksi</li>
                </ul>
                
                <h3>Kesenian Bali</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Tari Bali</strong>
                        <p>Legong, Kecak, Barong, Pendet</p>
                    </div>
                    <div class="detail-item">
                        <strong>Seni Rupa</strong>
                        <p>Lukisan gaya Ubud, patung kayu, ukiran batu</p>
                    </div>
                    <div class="detail-item">
                        <strong>Seni Pertunjukan</strong>
                        <p>Wayang kulit Bali, drama Gong, Arja</p>
                    </div>
                    <div class="detail-item">
                        <strong>Seni Musik</strong>
                        <p>Gamelan Bali, Jegog, Rindik</p>
                    </div>
                </div>
                
                <h3>Upacara Adat Penting</h3>
                <ul>
                    <li><strong>Upacara Potong Gigi (Mepandes)</strong>: Inisiasi kedewasaan</li>
                    <li><strong>Upacara Perkawinan</strong>: Prosesi yang rumit dan sakral</li>
                    <li><strong>Upacara Ngaben</strong>: Kremasi untuk mengantarkan roh ke alam baka</li>
                    <li><strong>Upacara Otonan</strong>: Perayaan hari kelahiran berdasarkan wuku</li>
                </ul>
            `,
            tags: ["Bali", "Hindu", "Seni", "Upacara"]
        },
        kalimantan: {
            title: "Kebudayaan Kalimantan - Kearifan Lokal Suku Dayak",
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            content: `
                <p>Kalimantan, pulau terbesar ketiga di dunia, merupakan rumah bagi berbagai suku Dayak dengan budaya yang masih kuat menjaga tradisi leluhur.</p>
                
                <h3>Suku-Suku Dayak Utama</h3>
                <ul>
                    <li><strong>Dayak Ngaju</strong>: Kalimantan Tengah, tradisi Tiwah</li>
                    <li><strong>Dayak Kenyah</strong>: Kalimantan Timur, telinga panjang</li>
                    <li><strong>Dayak Iban</strong>: Kalimantan Barat, tradisi berburu kepala</li>
                    <li><strong>Dayak Banjar</strong>: Kalimantan Selatan, pengaruh Islam Melayu</li>
                    <li><strong>Dayak Punan</strong>: Nomaden penghuni hutan pedalaman</li>
                </ul>
                
                <h3>Rumah Adat dan Arsitektur</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Rumah Betang</strong>
                        <p>Rumah panjang untuk beberapa keluarga</p>
                    </div>
                    <div class="detail-item">
                        <strong>Lamin</strong>
                        <p>Rumah adat Dayak Kenyah dengan ukiran panjang</p>
                    </div>
                    <div class="detail-item">
                        <strong>Balai</strong>
                        <p>Balai pertemuan adat di tengah kampung</p>
                    </div>
                    <div class="detail-item">
                        <strong>Sandung</strong>
                        <p>Rumah kecil untuk menyimpan tulang belulang</p>
                    </div>
                </div>
                
                <h3>Seni dan Kerajinan</h3>
                <ul>
                    <li><strong>Ukiran Kayu</strong>: Motif naga, burung enggang, manusia</li>
                    <li><strong>Anyaman</strong>: Tas rotan, tikar, topi tradisional</li>
                    <li><strong>Manik-Manik</strong>: Perhiasan dengan warna simbolis</li>
                    <li><strong>Tenun Ikat</strong>: Kain dengan motif khas Dayak</li>
                    <li><strong>Tato Tradisional</strong>: Simbol status, keberanian, dan kehidupan</li>
                </ul>
            `,
            tags: ["Kalimantan", "Dayak", "Hutan", "Tradisi"]
        },
        sulawesi: {
            title: "Kebudayaan Sulawesi - Keberagaman di Bentuk K",
            image: "https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            content: `
                <p>Sulawesi dengan bentuknya yang unik seperti huruf K, menjadi rumah bagi berbagai suku dengan budaya yang berbeda-beda.</p>
                
                <h3>Etnis Utama Sulawesi</h3>
                <ul>
                    <li><strong>Suku Bugis</strong>: Pelaut ulung dengan perahu pinisi</li>
                    <li><strong>Suku Makassar</strong>: Pedagang dan pelaut dengan karakter kuat</li>
                    <li><strong>Suku Toraja</strong>: Tradisi kematian megah dan rumah tongkonan</li>
                    <li><strong>Suku Minahasa</strong>: Pengaruh budaya Eropa yang kuat</li>
                    <li><strong>Suku Mandar</strong>: Pembuat perahu tradisional</li>
                </ul>
                
                <h3>Maritim dan Pelayaran</h3>
                <p>Sulawesi terkenal dengan tradisi maritimnya:</p>
                <ul>
                    <li><strong>Perahu Pinisi</strong>: Kapal kayu tradisional Bugis-Makassar</li>
                    <li><strong>Pelayaran Nusantara</strong>: Rute perdagangan rempah-rempah</li>
                    <li><strong>Teknik Navigasi</strong>: Berdasarkan bintang dan alam</li>
                    <li><strong>UNESCO</strong>: Pinisi sebagai Warisan Budaya Tak Benda (2017)</li>
                </ul>
                
                <h3>Tradisi Unik Sulawesi</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Rambu Solo'</strong>
                        <p>Upacara kematian megah suku Toraja</p>
                    </div>
                    <div class="detail-item">
                        <strong>Ma'Nene</strong>
                        <p>Tradisi mengganti pakaian jenazah di Toraja</p>
                    </div>
                    <div class="detail-item">
                        <strong>Mappalili</strong>
                        <p>Upacara syukur panen masyarakat Bugis</p>
                    </div>
                    <div class="detail-item">
                        <strong>Mappadendang</strong>
                        <p>Tradisi menumbuk padi bersama-sama</p>
                    </div>
                </div>
            `,
            tags: ["Sulawesi", "Bugis", "Toraja", "Maritim"]
        },
        papua: {
            title: "Kebudayaan Papua - Kearifan Lokal di Ujung Timur",
            image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
            content: `
                <p>Papua, pulau terbesar kedua di dunia, menyimpan kekayaan budaya suku-suku asli yang masih menjaga tradisi leluhur secara turun-temurun.</p>
                
                <h3>Suku-Suku Asli Papua</h3>
                <ul>
                    <li><strong>Suku Dani</strong>: Lembah Baliem, petani ubi jalar</li>
                    <li><strong>Suku Asmat</strong>: Pengukir kayu terkenal di dunia</li>
                    <li><strong>Suku Korowai</strong>: Penghuni rumah pohon</li>
                    <li><strong>Suku Yali</strong>: Lembah Yali dengan koteka panjang</li>
                    <li><strong>Suku Mee</strong>: Penghuni dataran tinggi Papua</li>
                </ul>
                
                <h3>Kearifan Lokal dan Ekologi</h3>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Sistem Pertanian</strong>
                        <p>Bakar batu, irigasi tradisional, terasering</p>
                    </div>
                    <div class="detail-item">
                        <strong>Pengobatan Tradisional</strong>
                        <p>Ramuan tumbuhan hutan Papua</p>
                    </div>
                    <div class="detail-item">
                        <strong>Pengelolaan Sumber Daya</strong>
                        <p>Sasi sebagai sistem konservasi tradisional</p>
                    </div>
                    <div class="detail-item">
                        <strong>Arsitektur Tradisional</strong>
                        <p>Honai, rumah bundar dari jerami</p>
                    </div>
                </div>
                
                <h3>Seni dan Ekspresi Budaya</h3>
                <ul>
                    <li><strong>Ukiran Asmat</strong>: Patung leluhur dan perahu arwah</li>
                    <li><strong>Noken</strong>: Tas rajutan dari serat kayu (UNESCO 2012)</li>
                    <li><strong>Tari Perang</strong>: Simbol keberanian dan persatuan</li>
                    <li><strong>Musik Tifa</strong>: Genderang tradisional komunikasi</li>
                    <li><strong>Lukisan Tubuh</strong>: Pewarna alami dari tumbuhan</li>
                </ul>
            `,
            tags: ["Papua", "Suku Asli", "Tradisi", "Alam"]
        }
    }
};

// State aplikasi
let currentFilter = {
    category: 'all',
    region: 'all'
};

let map;
let markers = [];
let activeMarkers = [];
let selectedMarker = null;
let markerLayerGroup;

// Initialize Leaflet Map
function initMap() {
    // Initialize the map centered on Indonesia
    map = L.map('leafletMap').setView([-2.5489, 118.0149], 5);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);
    
    // Create a layer group for markers
    markerLayerGroup = L.layerGroup().addTo(map);
    
    // Setup map controls
    setupMapControls();
    
    // Render initial markers
    renderMarkers();
    
    // Handle map click to close info
    map.on('click', function() {
        hideMarkerInfo();
    });
}

// Setup map controls
function setupMapControls() {
    const zoomInBtn = document.getElementById('zoomIn');
    const zoomOutBtn = document.getElementById('zoomOut');
    const resetBtn = document.getElementById('resetMap');
    
    zoomInBtn.addEventListener('click', () => {
        map.setZoom(map.getZoom() + 1);
    });
    
    zoomOutBtn.addEventListener('click', () => {
        map.setZoom(map.getZoom() - 1);
    });
    
    resetBtn.addEventListener('click', () => {
        map.setView([-2.5489, 118.0149], 5);
        hideMarkerInfo();
    });
}

// Render markers berdasarkan filter
function renderMarkers() {
    // Clear existing markers
    markerLayerGroup.clearLayers();
    markers = [];
    activeMarkers = [];
    
    // Filter markers based on current filter
    const filteredMarkers = culturalData.markers.filter(marker => {
        const categoryMatch = currentFilter.category === 'all' || marker.category === currentFilter.category;
        const regionMatch = currentFilter.region === 'all' || marker.region === currentFilter.region;
        return categoryMatch && regionMatch;
    });
    
    // Update total markers count
    document.getElementById('totalMarkers').textContent = filteredMarkers.length;
    
    // Create markers for each filtered item
    filteredMarkers.forEach(markerData => {
        // Create custom HTML for marker
        const markerHtml = `
            <div class="custom-marker" style="background-color: ${markerData.color};">
                <i class="${markerData.icon}"></i>
            </div>
        `;
        
        // Create custom icon
        const customIcon = L.divIcon({
            html: markerHtml,
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 15],
            popupAnchor: [0, -15]
        });
        
        // Create marker
        const marker = L.marker([markerData.position.lat, markerData.position.lng], {
            icon: customIcon,
            title: markerData.title
        }).addTo(markerLayerGroup);
        
        // Create popup content
        const popupContent = createPopupContent(markerData);
        
        // Bind popup to marker
        marker.bindPopup(popupContent, {
            maxWidth: 300,
            className: 'custom-popup'
        });
        
        // Add click event
        marker.on('click', function(e) {
            showSideMarkerInfo(markerData);
            map.setView(e.latlng, map.getZoom(), {
                animate: true
            });
        });
        
        // Store marker reference
        markers.push(marker);
        activeMarkers.push(markerData);
    });
    
    // Fit bounds to show all markers if there are any
    if (filteredMarkers.length > 0) {
        const bounds = L.latLngBounds(filteredMarkers.map(m => [m.position.lat, m.position.lng]));
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}

// Create popup content for markers
function createPopupContent(markerData) {
    return `
        <div class="popup-header">
            <h3>${markerData.title}</h3>
        </div>
        <div class="popup-content">
            <p>${markerData.description}</p>
            <p><strong>Kategori:</strong> ${getCategoryName(markerData.category)}</p>
            <p><strong>Pulau:</strong> ${getRegionName(markerData.region)}</p>
            <button class="popup-btn" onclick="showArticle(${markerData.id})">
                <i class="fas fa-book-open"></i> Baca Artikel Lengkap
            </button>
        </div>
    `;
}

// Show side marker info panel
function showSideMarkerInfo(markerData) {
    const markerInfo = document.getElementById('markerInfo');
    const markerTitle = document.getElementById('markerTitle');
    const markerContent = document.getElementById('markerContent');
    
    selectedMarker = markerData;
    
    markerTitle.textContent = markerData.title;
    markerContent.innerHTML = `
        <h4>${markerData.description}</h4>
        <p><strong>Kategori:</strong> ${getCategoryName(markerData.category)}</p>
        <p><strong>Pulau:</strong> ${getRegionName(markerData.region)}</p>
        <button class="view-article-btn" onclick="showArticle(${markerData.id})">
            <i class="fas fa-book-open"></i> Baca Artikel Lengkap
        </button>
    `;
    
    markerInfo.classList.add('active');
}

// Hide marker info
function hideMarkerInfo() {
    document.getElementById('markerInfo').classList.remove('active');
    selectedMarker = null;
}

// Show article in modal
function showArticle(markerId) {
    const marker = culturalData.markers.find(m => m.id === markerId);
    if (!marker) return;
    
    const modalBody = document.getElementById('modalBody');
    const article = marker.article;
    
    modalBody.innerHTML = `
        <div class="article-content">
            <h2>${article.title}</h2>
            <img src="${article.image}" alt="${article.title}">
            ${article.content}
            <div class="article-footer">
                <span><i class="fas fa-tags"></i> ${article.tags.join(', ')}</span>
                <span><i class="fas fa-calendar"></i> ${new Date().toLocaleDateString('id-ID')}</span>
            </div>
        </div>
    `;
    
    document.getElementById('articleModal').classList.add('active');
}

// Show region article
function showRegionArticle(region) {
    const regionData = culturalData.regionArticles[region];
    if (!regionData) return;
    
    const modalBody = document.getElementById('regionModalBody');
    
    modalBody.innerHTML = `
        <div class="article-content">
            <h2>${regionData.title}</h2>
            <img src="${regionData.image}" alt="${regionData.title}">
            ${regionData.content}
            <div class="article-footer">
                <span><i class="fas fa-tags"></i> ${regionData.tags.join(', ')}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${getRegionName(region)}</span>
            </div>
        </div>
    `;
    
    document.getElementById('regionModal').classList.add('active');
}

// Close modals
function closeModal() {
    document.getElementById('articleModal').classList.remove('active');
}

function closeRegionModal() {
    document.getElementById('regionModal').classList.remove('active');
}

// Show random culture
function showRandomCulture() {
    if (activeMarkers.length === 0) {
        alert('Tidak ada budaya yang ditampilkan. Coba ubah filter!');
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * activeMarkers.length);
    const randomMarker = activeMarkers[randomIndex];
    
    const marker = markers[randomIndex];
    if (marker) {
        showSideMarkerInfo(randomMarker);
        map.setView(marker.getLatLng(), map.getZoom(), {
            animate: true
        });
        marker.openPopup();
    }
}

// Setup landing page
function setupLandingPage() {
    const startBtn = document.getElementById('startJourney');
    const shortcutBtns = document.querySelectorAll('.shortcut-btn');
    
    startBtn.addEventListener('click', () => {
        document.getElementById('landingPage').classList.remove('active');
        document.getElementById('landingPage').classList.add('hidden');
        document.getElementById('mapPage').classList.add('active');
        
        // Initialize map when page is shown
        if (!map) {
            initMap();
        }
    });
    
    shortcutBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const island = this.dataset.island;
            document.getElementById('landingPage').classList.remove('active');
            document.getElementById('landingPage').classList.add('hidden');
            document.getElementById('mapPage').classList.add('active');
            
            // Initialize map if not already initialized
            if (!map) {
                initMap();
            }
            
            // Apply filter after a short delay
            setTimeout(() => {
                currentFilter.region = island;
                updateFilterButtons();
                renderMarkers();
            }, 100);
        });
    });
}

// Setup map page
function setupMapPage() {
    // Back to home button
    document.getElementById('backToHome').addEventListener('click', () => {
        document.getElementById('mapPage').classList.remove('active');
        document.getElementById('landingPage').classList.remove('hidden');
        document.getElementById('landingPage').classList.add('active');
        resetFilters();
    });
    
    // Filter panel toggle
    document.getElementById('toggleFilter').addEventListener('click', () => {
        document.getElementById('filterPanel').classList.add('active');
    });
    
    document.getElementById('closeFilter').addEventListener('click', () => {
        document.getElementById('filterPanel').classList.remove('active');
    });
    
    // Category filter buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter.category = this.dataset.category;
            renderMarkers();
        });
    });
    
    // Region filter buttons
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.region-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter.region = this.dataset.region;
            renderMarkers();
        });
    });
    
    // Region article buttons
    document.querySelectorAll('.article-region-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const region = this.dataset.region;
            showRegionArticle(region);
            document.getElementById('filterPanel').classList.remove('active');
        });
    });
    
    // Close marker info
    document.getElementById('closeMarkerInfo').addEventListener('click', hideMarkerInfo);
    
    // Explore all button
    document.getElementById('exploreAll').addEventListener('click', () => {
        resetFilters();
        alert('Menampilkan semua titik budaya!');
    });
    
    // Random culture button
    document.getElementById('randomCulture').addEventListener('click', showRandomCulture);
    
    // Save tour button
    document.getElementById('saveTour').addEventListener('click', saveTour);
    
    // Share map button
    document.getElementById('shareMap').addEventListener('click', shareMap);
    
    // Modal close buttons
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('closeRegionModal').addEventListener('click', closeRegionModal);
    
    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function() {
            closeModal();
            closeRegionModal();
        });
    });
}

// Update filter buttons
function updateFilterButtons() {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === currentFilter.category);
    });
    
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.region === currentFilter.region);
    });
}

// Reset semua filter
function resetFilters() {
    currentFilter = { category: 'all', region: 'all' };
    updateFilterButtons();
    renderMarkers();
}

// Simpan tur
function saveTour() {
    if (activeMarkers.length === 0) {
        alert('Tidak ada budaya yang ditampilkan untuk disimpan.');
        return;
    }
    
    const tourName = prompt('Beri nama untuk tur budaya Anda:', 'Tur Budaya Nusantara');
    if (tourName) {
        const tourData = {
            name: tourName,
            date: new Date().toISOString(),
            filters: { ...currentFilter },
            markers: activeMarkers.map(m => m.id)
        };
        
        const savedTours = JSON.parse(localStorage.getItem('nusantaraTours') || '[]');
        savedTours.push(tourData);
        localStorage.setItem('nusantaraTours', JSON.stringify(savedTours));
        
        alert(`Tur "${tourName}" berhasil disimpan!`);
    }
}

// Bagikan peta
function shareMap() {
    if (navigator.share) {
        navigator.share({
            title: 'Peta Budaya Indonesia - Nusantara Explorer',
            text: `Jelajahi ${activeMarkers.length} budaya Indonesia di Nusantara Explorer!`,
            url: window.location.href
        });
    } else {
        const shareText = `Jelajahi ${activeMarkers.length} budaya Indonesia di Nusantara Explorer! ${window.location.href}`;
        navigator.clipboard.writeText(shareText)
            .then(() => alert('Tautan telah disalin ke clipboard!'))
            .catch(() => prompt('Salin tautan berikut:', window.location.href));
    }
}

// Helper functions
function getCategoryName(category) {
    const categories = {
        'kuliner': 'Kuliner Tradisional',
        'tarian': 'Tarian Daerah',
        'musik': 'Alat Musik',
        'adat': 'Tradisi Adat',
        'pakaian': 'Pakaian Adat',
        'rumah': 'Rumah Adat'
    };
    return categories[category] || category;
}

function getRegionName(region) {
    const regions = {
        'sumatera': 'Sumatera',
        'jawa': 'Jawa',
        'bali': 'Bali & Nusa Tenggara',
        'kalimantan': 'Kalimantan',
        'sulawesi': 'Sulawesi',
        'papua': 'Papua & Maluku'
    };
    return regions[region] || region;
}

// Initialize app ketika DOM siap
document.addEventListener('DOMContentLoaded', function() {
    setupLandingPage();
    setupMapPage();
    
    // No need for window.initMap with Leaflet
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeRegionModal();
        hideMarkerInfo();
        document.getElementById('filterPanel').classList.remove('active');
    }
    if (e.key === 'r' || e.key === 'R') {
        showRandomCulture();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    if (map) {
        map.invalidateSize();
    }
});