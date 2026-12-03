let nama: string = "Budi";

console.log("Halo, " + nama);
console.log("Selamat belajar TypeScript!");























// // Deklarasi variabel tubuh ular
// const tubuh_ular = [
//   { x: 100, y: 100 },
//   { x: 75, y: 100 },
//   { x: 50, y: 100 },
//   { x: 25, y: 100 },
//   { x: 0, y: 100 }
// ];

// // // Canvas
// const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
// const ctx = canvas.getContext("2d")!;

// // Data pemain
// const dataPemain = {
//   nama: "Rumi",
//   skor: 0,
//   hidup: true
// };

// console.log("Data Pemain:", dataPemain);
// console.log("Nama:", dataPemain.nama);
// console.log("Skor:", dataPemain.skor);
// console.log("Hidup:", dataPemain.hidup);

// // // Operator aritmatika
// let panjangUlar: number = 3;
// panjangUlar = panjangUlar + 1;

// let nyawa: number = 3;
// nyawa = nyawa - 1;

// console.log("Panjang Ular:", panjangUlar);
// console.log("Nyawa:", nyawa);
// console.log("Hasil Perkalian:", 20 * 2);
// console.log("Hasil Pembagian:", 400 / 20);
// console.log("Sisa Pembagian:", 17 % 5);

// // Operator perbandingan
// console.log("Nyawa lebih dari 0:", nyawa > 0);
// console.log("Panjang ular sama dengan 4:", panjangUlar === 4);
// console.log("Nyawa kurang dari atau sama dengan 0:", nyawa <= 0);

// // Object apel dengan posisi acak
// const apel1 = {
//   x: Math.floor(Math.random() * 20) * 20,
//   y: Math.floor(Math.random() * 20) * 20
// };

// console.log("Posisi Apel:", apel1.x, apel1.y);

// // Background hitam
// ctx.fillStyle = "black";
// ctx.fillRect(0, 0, canvas.width, canvas.height);

// // Menggambar ular
// ctx.fillStyle = "green";

// for (let i = 0; i < tubuh_ular.length; i++) {
//   ctx.fillRect(
//     tubuh_ular[i].x,
//     tubuh_ular[i].y,
//     20,
//     20
//   );
// }

// // Menggambar apel
// ctx.fillStyle = "red";
// ctx.fillRect(apel1.x, apel1.y, 20, 20);

// // Percabangan if else: mendeteksi ular memakan apel
// if (
//   tubuh_ular[0].x === apel1.x &&
//   tubuh_ular[0].y === apel1.y
// ) {
//   console.log("Apel dimakan!");

//   // Menambah skor pemain
//   dataPemain.skor = dataPemain.skor + 10;

//   console.log("Skor Pemain:", dataPemain.skor);

//   // Mengubah posisi apel secara acak
//   apel1.x = Math.floor(Math.random() * 20) * 20;
//   apel1.y = Math.floor(Math.random() * 20) * 20;

//   console.log("Posisi Apel baru:", apel1.x, apel1.y);

//   // Menggambar apel di posisi baru
//   ctx.fillStyle = "red";
//   ctx.fillRect(apel1.x, apel1.y, 20, 20);

// } else {
//   console.log("Ular belum memakan apel");
// }

// // Percabangan if: memeriksa kondisi nyawa
// if (nyawa <= 0) {
//   dataPemain.hidup = false;
//   console.log("Game Over!");
// }

// // Menampilkan kondisi pemain
// console.log("Nyawa:", nyawa);
// console.log("Skor Pemain:", dataPemain.skor);
// console.log("Pemain Hidup:", dataPemain.hidup);









































// // // deklarasi variabel
// // // buatlah tubuh ular sebanyak 3 , dengan ttp satu baris dan juga beda warna  , 
// // // tiap tubuh ular jaraknya 25 

// // const posisi_Ular = [
// //     {x: 100, y: 200 }, // 0
// //     {x :75 , y : 200},//1
// //     {x :50 , y : 200} ,// 2  
// //      {x :25 , y : 200} // 2  
// //  ];
// //                 // 0           1           2        3      4      5
// // const nama_murid = ["fitri", "yasmine", "dinda", "aira", "noa", "radit"];
// // console.log("Nama murid:", nama_murid[2]);

// // //  //constanta
// //  const apel = 
// //  { x:100, y: 100 }

// // //  const nama = { nama : "fitri" , kelas : "10 RPL"}

// //  console.log("Panjang Ular:", posisi_Ular);

// //  console.log("Posisi Apel:", apel.x, apel.y);
 
// //  console.log("Apel dimakan!");



// // ctx.fillStyle = "red";
// // ctx.fillRect( // untuk membuat kotak , rect = rectangle = kotak 
// //     apel.x,
// //     apel.y,
// //     50,// width
// //     50 // height
// // );

// // ctx.fillStyle = "yellow";
// // ctx.fillRect( // untuk membuat kotak , rect = rectangle = kotak 
// //     posisi_Ular [0].x ,
// //     posisi_Ular [0].y ,
// //     20,// width
// //     20 // height
// // );

// // ctx.fillStyle = "orange";
// // ctx.fillRect( // untuk membuat kotak , rect = rectangle = kotak 
// //     posisi_Ular [1].x ,
// //     posisi_Ular [1].y ,
// //     20,// width
// //     20 // height
// // );

// // ctx.fillStyle = "blue";
// // ctx.fillRect( // untuk membuat kotak , rect = rectangle = kotak 
// //     posisi_Ular [1].x ,
// //     posisi_Ular [2].y ,
// //     20,// width
// //     20 // height
// // );

// //  let panjang_Ular: number = 10 ; // angka 
// //  const nama_Ular : string = "mongmong";
// //  const gameover : boolean = true;
// //  let skor : number = 3;


// //  console.log (panjang_Ular);
// //  console.log (nama_Ular);
// //  console.log (gameover);

// // if (posisi_Ular[0].x === apel.x && posisi_Ular[0].y === apel.y) {
// //     panjangUlar = panjangUlar + 1;

// //     console.log("Apel dimakan!");
// //     console.log("Panjang Ular:", panjangUlar);

// //     apel.x = Math.floor(Math.random() * 400);
// //     apel.y = Math.floor(Math.random() * 400);

// //     console.log("Posisi Apel baru:", apel.x, apel.y);    
// // }

// // let x = 320; 
// // let y = 90;

// // if ( x >= 380 || x < 0 || y < 0 || y >= 380 ) {
// //     console.log ("Game Over")
// // }else {
// //     console.log("tidak game over")
// // }


// // if (skor <= 0) {
// //   console.log("Game Over!");
// // }else {
// //   console.log("WIN")
// // }

// // // for (let i = 1 ; i <= 50; i++){ // increment = untuk selalu bertambah 
// // //     console.log(i);
// // // }

// // posisi_Ular.forEach((bagian, index) => {
// //     if  (index === 0) {
// //         ctx.fillStyle = "pink";
// //     }   else if (index === 1){
// //         ctx.fillStyle = "green";
// //     }   else if (index === 2){
// //         ctx.fillStyle = "green"
// //     } else 
// //         ctx.fillStyle = "yellow"

// //     ctx.fillRect(bagian.x, bagian.y, 20, 20);
// // });


 

// // // // poin rizal  kebanyakn 5 

// // // const tubuh_ular = [ //array
// // //     { x: 100, y: 100},
// // //     { x: 75, y: 100},
// // //     { x: 50, y: 100},
// // //     { x: 25, y: 100},
// // //     { x: 0, y: 100}

// // // ];


// // // const apel = [
// // //     { x: 0, y: 0 },   // 0    // Pojok kiri atas
// // //     { x: 380, y: 0 },    // 1 // Pojok kanan atas
// // //     { x: 0, y: 380 },     //  2  Pojok kiri bawah
// // //     { x: 380, y: 380 } // 3 
// // // ];


// // // // Cek apakah ular memakan apel
// // // // if (
// // // //     tubuh_ular[0].x === apel.x &&
// // // //     tubuh_ular[0].y === apel.y
// // // // ) 
// // // // {
// // // //     panjang_Ular = panjang_Ular + 1;

// // // //     apel.x = Math.floor(Math.random() * 400);
// // // //     apel.y = Math.floor(Math.random() * 400);

// // // //     console.log("Posisi Apel baru:", apel.x, apel.y);
// // // // };

// // // const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
// // // const ctx = canvas.getContext("2d")!;

// // // ctx.fillStyle = "blue";
// // // ctx.fillRect( tubuh_ular[0].x, tubuh_ular[0].y, 20, 20 );
// // //              // koordinat x    koordinat y      p    l
// // // ctx.fillStyle = "green";
// // // ctx.fillRect( 
// // //     tubuh_ular[1].x, 
// // //     tubuh_ular[1].y,
// // //     20, 
// // //     20 );

// // // ctx.fillStyle = "pink";
// // // ctx.fillRect( 
// // //     tubuh_ular[2].x, 
// // //     tubuh_ular[2].y,
// // //     20, 
// // //     20);

// // // ctx.fillStyle = "red";
// // // ctx.fillRect( apel[0].x, apel[0].y, 20, 20 );
// // // ctx.fillStyle = "red";
// // // ctx.fillRect( apel[1].x, apel[1].y, 20, 20 );
// // // ctx.fillStyle = "red";
// // // ctx.fillRect( apel[2].x, apel[2].y, 20, 20 );
// // // ctx.fillStyle = "red";
// // // ctx.fillRect( apel[3].x, apel[3].y, 20, 20 );

// // // const namaPemain: string = "Rumi";
// // // const gameOver: boolean = true; // true atau false 
// // // let nyawa : number = 10;

// // // console.log("Nama:", namaPemain);
// // // console.log("Game Over:", gameOver);
// // // nyawa = nyawa - 1; 

// // // // object 
// // // const siswa = {
// // //     nama : "Shofia",
// // //     no_absen : 13,
// // //     kelas : "10 RPL"
// // // };
 
// // // // array                0        1         2        3        4

// let score : number = 15;
// score += 20 ;
// score = score + 20 ;

// console.log("Sisa Nyawa Sekarang:", nyawa);
// console.log("Score terbaru :", score);

// // // let playerX: number = 0;
// // // let playerY: number = 370;

// // // const playerSize: number = 30;



// // // let GameOver : boolean = false;


// // // // ctx.fillStyle = "pink";
// // // // ctx.fillRect(playerX, playerY, playerSize, playerSize);

// // // console.log("Posisi X : ", playerX);
// // // console.log("Posisi Y : ", playerY);
// // // console.log("GameOver : ", GameOver);

// // // // SMKN 2 KRAKSAAN 
// // // // const tubuhUlar = [
// // // //     { x: 100, y: 100},
// // // //     { x: 380, y: 100},
// // // //     { x: 100, y: 390}
// // // // ];

// // // // // const rintangan = [
// // // // //     { x: 110, y: 300},
// // // // //     { x: 90, y: 300},
// // // // //     { x: 70, y: 300},
// // // // // ]

// // // // const apel = [
// // // //     { x: 380, y: 0},
// // // //     { x: 1, y: 380 },
// // // //     { x: 380, y: 380},
// // // //     { x: 0, y: 0},
// // // // ]


// // // // let panjangUlar: number = 1;



// // // // const canvas = document.getElementById("gameCanvas") as
// // // // HTMLCanvasElement
// // // // const ctx = canvas.getContext("2d")!;

// // // // ctx.fillStyle = "lime";



// // // // // rintangan.forEach((bagian, index) => {
// // // // //     if  (index === 0) {
// // // // //         ctx.fillStyle = "yellow";
// // // // //     }   else if (index === 1){
// // // // //         ctx.fillStyle = "purple";
// // // // //     }   else if (index === 2){
// // // // //         ctx.fillStyle = "brown"
// // // // //     }

// // // // //     ctx.fillRect(bagian.x, bagian.y, 20, 20);
// // // // // });

// // // // apel.forEach((bagian, index) => {
// // // //     if  (index === 0) {
// // // //         ctx.fillStyle = "red";
// // // //     }   else if (index === 1){
// // // //         ctx.fillStyle = "red";
// // // //     }   else if (index === 2){
// // // //         ctx.fillStyle = "red"
// // // //     }   else if (index === 2){
// // // //         ctx.fillStyle = "red"
// // // //     }

// // // //     ctx.fillRect(bagian.x, bagian.y, 20, 20);
// // // // });

// // // // // ctx.fillStyle = "pink";
// // // // // ctx.fillRect(
// // // // //     tubuhUlar[0].x,
// // // // //     tubuhUlar[0].y,
// // // // //     20,
// // // // //     20
// // // // // );

// // // // // ctx.fillStyle = "violet";
// // // // // ctx.fillRect(
// // // // //     tubuhUlar[1].x,
// // // // //     tubuhUlar[1].y,
// // // // //     20,
// // // // //     20
// // // // // )

// // // // // ctx.fillStyle = "black";
// // // // // ctx.fillRect(
// // // // //     tubuhUlar[2].x,
// // // // //     tubuhUlar[2].y,
// // // // //     20,
// // // // //     20
// // // // // );

// // // // // ctx.fillStyle = "red";
// // // // // ctx.fillRect(
// // // // //     apel.x,
// // // // //     apel.y,
// // // // //     20,
// // // // //     20
// // // // // );

// // // // const pemain: string = "bimayudha";

// // // // let nyawa: number = 3;
// // // // let score: number = 0;
// // // // let level: number = 1;


// // // // let GameOver: boolean = false;
// // // // let sedangPause: boolean = false;

// // // // console.log(pemain);
// // // // console.log(nyawa);
// // // // console.log(score);
// // // // console.log(level);
// // // // console.log(GameOver);
// // // // console.log(sedangPause);

// // // // for (let i = 0 ; i < tubuhUlar.length; i++){
// // // //     console.log ("Bagian ular ke -" + i);
// // // //     console.log ( "X :" , tubuhUlar[i].x);
// // // //     console.log ( "y :" , tubuhUlar[i].y);
// // // // }





// // // // for (let i = 0; i < tubuhUlar.length; i++) {
// // // //     if (tubuhUlar[i].x >= 380) {
// // // //         console.log("Bagian ular ke-" + i + " menyentuh tepi kanan!");
// // // //     } else if (tubuhUlar[i].x <= 0) {
// // // //         console.log("Bagian ular ke-" + i + " menyentuh tepi kiri!");
// // // //     } else if (tubuhUlar[i].y <= 0) {
// // // //         console.log("Bagian ular ke-" + i + " menyentuh tepi atas!");
// // // //     } else if (tubuhUlar[i].y >= 380) {
// // // //         console.log("Bagian ular ke-" + i + " menyentuh tepi bawah!");
// // // //     }
// // // // }

// // // // // =====================
// // // // // DATA ULAR
// // // // // =====================

// // // // const ularX: number = 0;
// // // // const ularY: number = 370;
// // // // const ularSize: number = 30;
// // // // const ularColor: string = "lime";

// // // // // =====================
// // // // // DATA APEL
// // // // // =====================

// // // // const apelX: number = 350;
// // // // const apelY: number = 50;
// // // // const apelSize: number = 20;
// // // // const apelColor: string = "red";

// // // // // =====================
// // // // // DATA RINTANGAN
// // // // // =====================

// // // // // const rintanganX: number = 150;
// // // // // const rintanganY: number = 180;
// // // // // const rintanganWidth: number = 100;
// // // // // const rintanganHeight: number = 30;
// // // // // const rintanganColor: string = "brown";

// // // // const rintangan = {
// // // //     x : 150,
// // // //     y : 180,
// // // //     width : 100,
// // // //     height : 30,
// // // //     color : "pink"
// // // // };

// // // // // =====================
// // // // // BACKGROUND
// // // // // =====================

// // // // ctx.fillStyle = "black";
// // // // ctx.fillRect(
// // // //     0,
// // // //     0,
// // // //     canvas.width,
// // // //     canvas.height
// // // // );

// // // // // =====================
// // // // // GAMBAR ULAR
// // // // // =====================

// // // // ctx.fillStyle = ularColor;

// // // // ctx.fillRect(
// // // //     ularX,
// // // //     ularY,
// // // //     ularSize,
// // // //     ularSize
// // // // );

// // // // // =====================
// // // // // GAMBAR APEL
// // // // // =====================

// // // // ctx.fillStyle = apelColor;

// // // // ctx.fillRect(
// // // //     apelX,
// // // //     apelY,
// // // //     apelSize,
// // // //     apelSize
// // // // );

// // // // // =====================
// // // // // GAMBAR RINTANGAN
// // // // // =====================

// // // // ctx.fillStyle = rintangan.color;
// // // // ctx.fillRect(
// // // //     rintangan.x,
// // // //     rintangan.y,
// // // //     rintangan.width,
// // // //     rintangan.height
// // // // );
// // // // // =====================
// // // // // DATA PEMAIN
// // // // // =====================

// // // // console.log("Nama Pemain:", namaPemain);
// // // // console.log("Skor:", skor);
// // // // console.log("Game Over:", gameOver);

// // // //SMK PURWOSARI 
// // // // const tubuh_ular = [
// // // //     {x : 100, y: 100  },
// // // //     {x : 75, y: 100  },
// // // //     {x : 50, y: 100  },
// // // //     {x : 25, y: 100  },
// // // //     {x : 0, y: 100  }
// // // // ];


// // // // //apel
// // // // const apel = {
// // // //     x: 380,
// // // //     y: 380
// // // // };
// // // // //rintangan
// // // // const rintangan_baru= [
// // // //     {
// // // //     x: 150,
// // // //     y: 200,
// // // //     width: 100,
// // // //     height: 30,
// // // //     color: "darkblue"
// // // // },
// // // // {
// // // //     x: 50,
// // // //     y: 300,
// // // //     width: 80,
// // // //     height: 30,
// // // //     color: "darkgreen"
// // // // },

// // // // ];
// // // // const namaPemain: string = "Rumi";
// // // // let skor: number = 0;
// // // // let nyawa: number = 3;
// // // // let levelGame: number = 1;
// // // // let gameOver: boolean = false;
// // // // let sedangPause: boolean = false;


// // // // skor = skor + 10;
// // // // nyawa = nyawa -1;
// // // // levelGame = levelGame + 1;

// // // // skor += 20;   // % 
// // // // nyawa -= 2;
// // // // levelGame += 2;

// // // // console.log(20*2);
// // // // console.log(20/2);
// // // // console.log(17%5);


// // // // const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
// // // // const ctx = canvas.getContext("2d")!;

// // // // console.log("Nama Pemain:", namaPemain);
// // // // console.log("Skor:", skor);
// // // // console.log("Nyawa:", nyawa);  
// // // // console.log("Level:", levelGame);
// // // // console.log("Game Over:", gameOver);
// // // // console.log("Sedang Pause:", sedangPause);

// // // // skor = 100;
// // // // levelGame = 2;

// // // // console.log("Skor setelah berubah:", skor);
// // // // console.log("Level setelah berubah:", levelGame);


// // // // for (let i = 0; i < 5; i++) { // increment = selalu bertambah , decrement  (i--)
// // // //     tubuh_ular.push({
// // // //         x: 100 - i * 25, // 100 = 0 , 75 , 50 , 25 , 0 
// // // //         y: 100
// // // //     });
// // // // }


// // // // for (let i = 0 ; i < 4; i++){
// // // //     console.log(i);
// // // // }

// // // // function bagianUlar () {
// // // // tubuh_ular.forEach((bagian, index) => {
// // // //   if(index === 0) {
// // // //     ctx.fillStyle = "blue";
// // // //   } else if (index % 2 === 0) {
// // // //     ctx.fillStyle = "yellow";
// // // //   } else {
// // // //     ctx.fillStyle = "lime";
// // // //   }

// // // //   ctx.fillRect(
// // // //     bagian.x,
// // // //     bagian.y,
// // // //     20,
// // // //     20
// // // //   );
// // // // });
// // // // }

// // // // bagianUlar();


// // // // function umpan (x : number, y : number, warna : string )  {
// // // //     ctx.fillStyle = warna;
// // // //     ctx.fillRect(x, y, 20, 20);
// // // // }

// // // // umpan (100 , 350, "blue");
// // // // umpan (150 , 350, "orange");
// // // // umpan (280 , 350 , "red");

// // // // function rintangan (){
// // // //     rintangan_baru.forEach ((rintangan) => {
// // // //         ctx.fillStyle = rintangan.color;
// // // //         ctx.fillRect(
// // // //             rintangan.x,
// // // //             rintangan.y,
// // // //             rintangan.width,
// // // //             rintangan.height
// // // //         );
// // // //     })
// // // // };

// // // // rintangan();

// // // // function hitungGerak(x : number , langkah: number) : number {
// // // // return x + langkah;
// // // // }

// // // // const koordinatBaru = hitungGerak(100, 10); 
// // // // console.log("Koordinat Baru:", koordinatBaru);

// // // // console.log("koordinat baru " , hitungGerak(50, -20));

// // // // function tambah (a: number, b: number): number {
// // // //     return a + b;
// // // // }

// // // // const hasilTambah = tambah(10, 10);
// // // // console.log("Hasil Penjumlahan:", hasilTambah);


// // // // window.addEventListener("keydown", (event) => {
// // // //     console.log(event.key);
// // // // });

// // // // let arah = "KANAN";

// // // // window.addEventListener("keydown", (e) => {
// // // //     if (e.key === "ArrowUp" && arah !== "ATAS") {
// // // //         arah = "atas";
// // // //     } else if (e.key === "ArrowDown" && arah !== "BAWAH") {
// // // //         arah = "bawah";
// // // //     } else if (e.key === "ArrowLeft" && arah !== "KIRI") {
// // // //         arah = "kiri";
// // // //     } else if (e.key === "ArrowRight" && arah !== "KANAN") {
// // // //         arah = "kanan";
// // // //     }
    
// // // // });


// // // // function gerakUlar(){
// // // //     const kepala = tubuh_ular[0];

// // // //     let kepalaBaru = { 
// // // //         x : kepala.x,
// // // //         y : kepala.y
// // // //     };

// // // //     if (arah === "ATAS") {    
// // // //         kepalaBaru.y = hitungGerak(kepala.y, 20);
// // // //     }   else if (arah === "BAWAH") {
// // // //         kepalaBaru.y = hitungGerak(kepala.y, -20);
// // // //     }   else if (arah === "KIRI") {
// // // //         kepalaBaru.x = hitungGerak(kepala.x, -20);
// // // //     }   else if (arah === "KANAN") {
// // // //         kepalaBaru.x = hitungGerak(kepala.x, 20);
// // // //     }   

// // // //     tubuh_ular.unshift(kepalaBaru);

// // // // if (kepalaBaru.x === apel.x && kepalaBaru.y === apel.y) {
// // // //     skor += 10;
// // // //     console.log("Apel dimakan!");
// // // //     console.log("Skor:", skor); 
// // // // } else {
// // // //     tubuh_ular.pop();
// // // // }
// // // // }
// // // // function gameLoop(){
// // // //     gerakUlar();
// // // //     bagianUlar();
// // // //     rintangan();
// // // //     ctx.fillStyle = "black";
// // // // }

// // // // setInterval(gameLoop, 1000); // Call gameLoop every 1000ms (1 second)

// // // // if (
// // // //     tubuh_ular[0].x === apel.x &&
// // // //     tubuh_ular[0].y === apel.y
// // // // ) {
// // // //     skor += 10;
// // // //     console.log("Apel dimakan!");
// // // //     console.log("Skor:", skor);
// // // // } else {
// // // //     console.log("Apel tidak dimakan!");
// // // // }


// // // // if (nyawa <= 0 ) {
// // // //     console.log("Game Over!");
// // // // } else if (nyawa === 1){
// // // //     console.log("hati hati nyawa tinggal 1");
// // // // } else {
// // // //     console.log("Game masih berjalan, nyawa tersisa", nyawa);
// // // // }

// // // // function kelas(){
// // // //     console.log("Ini adalah fungsi kelas");
// // // //     console.log("Skor saat ini:", skor);
// // // // }

// // // // kelas();
// // // // kelas();

