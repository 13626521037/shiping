package com.example.shipin.dto;

public class UpdateUserDTO {
    private String nickname;
    private String avatar;
    private String email;
    private String phone;
    private Integer gender;
    private String signature;

    public String getNickname() { return nickname; }
    public void setNickname(String nickname) { this.nickname = nickname; }
    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public Integer getGender() { return gender; }
    public void setGender(Integer gender) { this.gender = gender; }
    public String getSignature() { return signature; }
    public void setSignature(String signature) { this.signature = signature; }
}
