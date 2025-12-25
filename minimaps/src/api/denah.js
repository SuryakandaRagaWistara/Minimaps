import { http } from "./http"

export const DenahAPI = {
    all(){
        return http.get("denah")
    },
    create(data){
        return http.post("/user", data)
    },
    update(id, data){
        return http.patch(`/users/${id}`, data)
    }

}