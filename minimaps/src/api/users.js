import {http} from "./http"

export const UserAPI = {
    all(){
        return http.get("/users");
    },
    create(data){
        return http.post("/users", data);
    },
    remove(id){
        return http.delete(`/users/${id}`);
    },
    findByUsername(username){
        return http.get(`/users?username=${username}`)
    }
}