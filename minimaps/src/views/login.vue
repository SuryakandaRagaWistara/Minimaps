<template>
  <div id="login-page">
    <div class="form">
      
      <h2>Login</h2> 

      <div class="input-group">
        <label for="username">Username:</label>
        <input type="text" id="username" v-model="username" placeholder="Masukkan Username Anda" />
      </div>

      <div class="input-group">
        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" placeholder="Masukkan Password Anda" />
      </div>
      
      <button @click="login" class="submit-button">
        Login
      </button>

      <p class="error-message">{{ error }}</p>

    </div>
  </div>
</template>

<script>
import { UserAPI } from "../api/users";
import router from "../Router/index";

export default{
    data(){
        return{
            username:"",
            password:"",
            error:"" 
        };
    },

    methods: {
        async login(){
            this.error = ""; 
            const usernameInput = this.username.trim();
            const passwordInput = this.password.trim();
            
            const res = await UserAPI.findByUsername(usernameInput);
            
            const user = res.data[0] 

            if(!user){
                this.error = "User tidak di temukan"
                this.eror = "user tidak dapat di temukana"
                return;
            }

            if (user.password !== passwordInput){
                this.error= "password eror";
                console.log("password dari input: ", passwordInput);
                console.log("password dari JSON: ",user.password)
                console.log(this.error)
                return;
            }

            localStorage.setItem("user", JSON.stringify(user)) 

            switch(user.role) {
                case "admin":
                    router.push("/admin");
                    break;
                case "user":
                    router.push("/user");
                    break;
                default:
                    router.push("/")
            }
        }
    }
};

</script>

<style scoped>
/* --- STYLING BERDASARKAN GAMBAR --- */

/* Latar Belakang Gelap */
#login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  /* Tambahkan warna latar belakang gelap yang hilang dari kode sebelumnya */

}

/* Kotak Formulir Utama (Menggantikan .form-container) */
.form {
  background-color: #f0f0f0;
  padding: 40px;
  width: 350px;
  border-radius: 20px; 
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2); 
}

/* Judul */
.form h2 {
    text-align: center;
    margin-bottom: 30px;
    color: #333;
}

/* Grup Input (Label dan Input) */
.input-group {
    margin-bottom: 25px;
    /* Tambahkan align-items: flex-start jika menggunakan flex untuk memastikan label di kiri, 
       tapi pada kasus ini tidak diperlukan karena label sudah display: block */
}

.input-group label {
  display: block;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 5px;
  color: #333;
  /* Perubahan untuk memastikan label tidak di tengah */
  text-align: left; 
}

/* Input Field */
.input-group input {
  width: 100%;
  padding: 5px 0;
  border: none;
  border-bottom: 2px solid #ccc; /* Garis bawah */
  background-color: transparent;
  outline: none;
  font-size: 18px;
  transition: border-bottom-color 0.3s;
  
  /* PERBAIKAN: Membuat teks input menjadi hitam */
  color: #000; 
}

.input-group input:focus {
  border-bottom-color: #007bff;
}

/* Tombol Submit */
.submit-button {
  width: 100%;
  padding: 12px 20px;
  margin-top: 30px;
  border: none;
  border-radius: 25px; 
  color: white;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
  box-shadow: 0 4px 10px rgba(0, 188, 212, 0.4); 
  background-color: #0064ce;
}

.submit-button:hover {
  background-color: #0088ff; 
}

/* Pesan Error */
.error-message {
  color: red;
  margin-top: 15px;
  text-align: center;
  font-size: 14px;
}
</style>