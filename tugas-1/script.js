<<<<<<< HEAD

/* ================= NAVIGASI ================= */
/* fungsi menampilkan section tertentu */

function showSection(sectionId){
/* ambil semua section */
let sections = document.querySelectorAll("main section");

/* sembunyikan semua */
sections.forEach(function(sec){sec.classList.add("hidden");});

/* tampilkan section dipilih */
document.getElementById(sectionId).classList.remove("hidden");

}

/* ================= DARK MODE ================= */
function toggleDarkMode(){
/* menambahkan class dark */
document.body.classList.toggle("dark");
}



/* ================= VALIDASI FORM ================= */
document.getElementById("formRegister").addEventListener("submit", function(e){
/* mencegah reload */
e.preventDefault();

/* ambil nilai input */
let nama = document.getElementById("nama").value;

let email = document.getElementById("email").value;

let program = document.getElementById("programDipilih").value;

/* cek apakah kosong */
if(nama=="" || email=="" || program==""){
alert("Semua data harus diisi");
}
else{
/* tampilkan data */
document.getElementById("hasil").innerHTML =
"Terdaftar sebagai:<br>" +
"Nama        : " + nama +
"<br>Email   : " + email +
"<br>Program : " + program;
/* alert sukses */
alert("Registrasi berhasil");
}

=======

/* ================= NAVIGASI ================= */
/* fungsi menampilkan section tertentu */

function showSection(sectionId){
/* ambil semua section */
let sections = document.querySelectorAll("main section");

/* sembunyikan semua */
sections.forEach(function(sec){sec.classList.add("hidden");});

/* tampilkan section dipilih */
document.getElementById(sectionId).classList.remove("hidden");

}

/* ================= DARK MODE ================= */
function toggleDarkMode(){
/* menambahkan class dark */
document.body.classList.toggle("dark");
}



/* ================= VALIDASI FORM ================= */
document.getElementById("formRegister").addEventListener("submit", function(e){
/* mencegah reload */
e.preventDefault();

/* ambil nilai input */
let nama = document.getElementById("nama").value;

let email = document.getElementById("email").value;

let program = document.getElementById("programDipilih").value;

/* cek apakah kosong */
if(nama=="" || email=="" || program==""){
alert("Semua data harus diisi");
}
else{
/* tampilkan data */
document.getElementById("hasil").innerHTML =
"Terdaftar sebagai:<br>" +
"Nama        : " + nama +
"<br>Email   : " + email +
"<br>Program : " + program;
/* alert sukses */
alert("Registrasi berhasil");
}

>>>>>>> 94a81a210b4b0a237757f5271dd975eb4441308c
});