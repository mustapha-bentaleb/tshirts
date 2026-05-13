package com.example.demo.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "tshirts")
public class TShirt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 👤 MANY TSHIRTS → 1 USER
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User owner;

    @Column(nullable = false)
    private int likesCount = 0;

    /** Filled only in list APIs when the caller is authenticated; not persisted. */
    @Transient
    private boolean likedByCurrentUser;

    // 🔗 ONE TSHIRT → MANY LIKES (Cascade delete)
    @OneToMany(mappedBy = "tshirt", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<Like> likes = new ArrayList<>();

    // 💬 ONE TSHIRT → MANY COMMENTS (Cascade delete)
    @OneToMany(mappedBy = "tshirt", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<TshirtComment> comments = new ArrayList<>();

    // 💰 ONE TSHIRT → MANY PURCHASE OFFERS (Cascade delete)
    @OneToMany(mappedBy = "tshirt", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<PurchaseOffer> purchaseOffers = new ArrayList<>();

    // 🎨 COLORS
    private String mainColor;
    private String secondColor;
    private String collarColor;
    private String insideColor;

    // 🧩 PATTERN
    private String pattern;

    // 🔢 TEXT
    private String number;
    private String name;

    @Column(name = "name_number_color")
    private String nameNumberColor;

    // 🔤 FONTS
    private String textFont;
    private String sponsorFont;

    // 🏷️ SPONSOR
    private String sponsor;
    private String sponsorColor;

    // 🏟️ BRAND
    private String brand;

    // 🖼️ LOGO
    private String logo;
    private String logoPosition;

    public TShirt() {}

    public TShirt(String name, User owner) {
        this.name = name;
        this.owner = owner;
    }

    // getters / setters

    public Long getId() { return id; }

    public User getOwner() { return owner; }
    public void setOwner(User owner) { this.owner = owner; }

    public int getLikesCount() { return likesCount; }
    public void setLikesCount(int likesCount) { this.likesCount = likesCount; }

    public boolean isLikedByCurrentUser() { return likedByCurrentUser; }
    public void setLikedByCurrentUser(boolean likedByCurrentUser) { this.likedByCurrentUser = likedByCurrentUser; }

    public String getMainColor() { return mainColor; }
    public void setMainColor(String mainColor) { this.mainColor = mainColor; }

    public String getSecondColor() { return secondColor; }
    public void setSecondColor(String secondColor) { this.secondColor = secondColor; }

    public String getCollarColor() { return collarColor; }
    public void setCollarColor(String collarColor) { this.collarColor = collarColor; }

    public String getInsideColor() { return insideColor; }
    public void setInsideColor(String insideColor) { this.insideColor = insideColor; }

    public String getPattern() { return pattern; }
    public void setPattern(String pattern) { this.pattern = pattern; }

    public String getNumber() { return number; }
    public void setNumber(String number) { this.number = number; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getNameNumberColor() { return nameNumberColor; }
    public void setNameNumberColor(String nameNumberColor) { this.nameNumberColor = nameNumberColor; }

    public String getTextFont() { return textFont; }
    public void setTextFont(String textFont) { this.textFont = textFont; }

    public String getSponsorFont() { return sponsorFont; }
    public void setSponsorFont(String sponsorFont) { this.sponsorFont = sponsorFont; }

    public String getSponsor() { return sponsor; }
    public void setSponsor(String sponsor) { this.sponsor = sponsor; }

    public String getSponsorColor() { return sponsorColor; }
    public void setSponsorColor(String sponsorColor) { this.sponsorColor = sponsorColor; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public String getLogo() { return logo; }
    public void setLogo(String logo) { this.logo = logo; }

    public String getLogoPosition() { return logoPosition; }
    public void setLogoPosition(String logoPosition) { this.logoPosition = logoPosition; }

    public List<Like> getLikes() { return likes; }
    public void setLikes(List<Like> likes) { this.likes = likes != null ? likes : new ArrayList<>(); }

    public List<TshirtComment> getComments() { return comments; }
    public void setComments(List<TshirtComment> comments) { this.comments = comments != null ? comments : new ArrayList<>(); }

    public List<PurchaseOffer> getPurchaseOffers() { return purchaseOffers; }
    public void setPurchaseOffers(List<PurchaseOffer> purchaseOffers) { this.purchaseOffers = purchaseOffers != null ? purchaseOffers : new ArrayList<>(); }
}