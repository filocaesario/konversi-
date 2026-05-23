// krus sederhana (contoh belajar, bukan kurs asli)
const rates ={
    IDR: {USD: 0.000065, EUR:0.000060 },
    USD: {IDR: 15400, EUR: 0.09},
    EUR:{ IDR: 16600, USD: 1.09}
};

// Ambil elemen
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const resultEl = document.getElementById("result");
const swapBtn = document.getElementById("swapBtn");

// Fungsi konversi
function convertCurrency(){
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Validasi
    if(!amount || amount <= 0) {
        resultEl.innerText ="";
        return;
    }
    if (from === to){
        resultEl.innerText = "pilih mata uang yang berbeda!";
        return;
    }

    // Hitung konversi
    const rate = rates[from][to];
    const result = amount * rate;

    // tampilkan hasil
    resultEl.innerText = `${amount} ${from} = ${result.toFixed(2)}${to}`;
}

// Event listener jalan otomatis setiap ada perubahan
amountInput.addEventListener("input", convertCurrency);
fromCurrency.addEventListener("change", convertCurrency);
toCurrency.addEventListener("change", convertCurrency);

// Event listener tombol swap
swapBtn.addEventListener("click", ()=> {
    //tukar value dari & ke
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    // konversi ulang setelah swap
    convertCurrency();
});