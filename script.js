        // Mendapatkan elemen
        const firstNumberInput = document.getElementById('firstNumber');
        const secondNumberInput = document.getElementById('secondNumber');
        const operationButtons = document.querySelectorAll('.operation-btn');
        const resultDiv = document.getElementById('result');
        
        let selectedOperation = null;
        
        // Menangani pemilihan operasi
        operationButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Hapus kelas aktif dari semua tombol
                operationButtons.forEach(btn => btn.classList.remove('active'));
                
                // Tambahkan kelas aktif ke tombol yang dipilih
                button.classList.add('active');
                
                // Simpan operasi yang dipilih
                selectedOperation = button.getAttribute('data-op');
                
                // Hitung otomatis setelah memilih operasi
                calculate();
            });
        });
        
        // Fungsi untuk menghitung
        function calculate() {
            const firstNumber = parseFloat(firstNumberInput.value);
            const secondNumber = parseFloat(secondNumberInput.value);
            
            // Hapus kelas error jika ada
            resultDiv.classList.remove('error');
            
            // Validasi input
            if (isNaN(firstNumber) || isNaN(secondNumber)) {
                resultDiv.textContent = 'Input tidak valid.Harap masukkan angka yang benar.';
                resultDiv.classList.add('error'); // Tambahkan kelas error untuk warna merah
                return;
            }
            
            if (selectedOperation === null) {
                resultDiv.textContent = 'Pilih operasi terlebih dahulu';
                return;
            }
            
            let result;
            
            switch (selectedOperation) {
                case '+':
                    result = firstNumber + secondNumber;
                    break;
                case '-':
                    result = firstNumber - secondNumber;
                    break;
                case '*':
                    result = firstNumber * secondNumber;
                    break;
                case '/':
                    if (secondNumber === 0) {
                        resultDiv.textContent = 'Tidak bisa dibagi dengan nol';
                        return;
                    }
                    result = firstNumber / secondNumber;
                    break;
                default:
                    result = 'Operasi tidak valid';
            }
            
            // Tampilkan hasil
            resultDiv.textContent = result;
        }
        
        // Event listener untuk input angka
        firstNumberInput.addEventListener('input', () => {
            if (selectedOperation !== null) {
                calculate();
            }
        });
        
        secondNumberInput.addEventListener('input', () => {
            if (selectedOperation !== null) {
                calculate();
            }
        });