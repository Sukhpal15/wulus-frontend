<template>
  <header
    :class="{
      'no-banner': (topBannerLoaded && isTopBannerClosed) || !isPublic,
    }"
  >
    <banner
      v-if="!isTopBannerClosed"
      class="top-banner"
      :banner="topBanner"
      @close="topBannerClosed"
    />

    <div class="top-wrapper">
      <div class="container-fluid">
        <div class="wrap flex sided">
          <div class="flex right text-upper">
            <div class="pos-rel">
              <nuxt-link to="/#" style="pointer-events: none">
                WELCOME TO WULUS!
              </nuxt-link>

              <span>|</span>

              <nuxt-link to="/user/profile">
                {{ $t("header.account") }}
              </nuxt-link>
              <span>|</span>

              <nuxt-link to="/page/about-us">
                {{ $t("header.about") }}
              </nuxt-link>
              <span>|</span>

              <nuxt-link to="/user/wishlists">
                {{ $t("header.wishList") }}
              </nuxt-link>
              <span>|</span>
              <button
                aria-label="Logout"
                v-show="isLoggedIn"
                class="clear-btn"
                @click.prevent="loggingOut"
              >
                {{ $t("header.logout") }}
              </button>
            </div>
            <div class="flex gap-5" v-if="!isLoggedIn">
              <template v-if="sellerSignUp">
                <nuxt-link to="/seller/register" class="flex gap-5">
                  {{ $t("date.bav") }}
                </nuxt-link>
                <span>|</span>
              </template>

              <nuxt-link to="/login" class="flex gap-5">
                {{ $t("header.login") }}
              </nuxt-link>
              <span>|</span>
              <nuxt-link to="/register" class="flex gap-5">
                {{ $t("header.register") }}
              </nuxt-link>
            </div>

            <!-- <nuxt-link v-else to="/user/profile" class="flex gap-5">
              <i class="icon user-icon" />
              {{ $t("header.profile") }}
            </nuxt-link> -->
          </div>
        </div>
      </div>
    </div>
    <div class="header-main">
      <div class="container">
        <div class="container-fluid flex pos-rel topsection">
          <div class="left-area">
            <nuxt-link to="/" class="logo">
              <img
                :src="imageURL({ image: site_setting.header_logo })"
                :alt="$t('footer.siteLogo')"
                height="40"
                width="139"
              />
            </nuxt-link>
          </div>
          <div class="search_headform" :class="{ 'search_open': isSearchOpen }">
            <button class="flex close_form" @click="toggleClass('search')">
                x
              </button>
            <form class="search-input grow" @submit.prevent="search">
              <input
                @focus="openSearchPopup"
                @blur="blurSearchInput"
                type="text"
                :placeholder="$t('header.searchHere')"
                v-model="searchedText"
              />
              <button aria-label="submit" type="submit" class="flex">
                <i class="icon search-icon" />
              </button>

              <search-popup
                v-if="searchPopup"
                :searched-text="searchedText"
                @close="closeSearchPopup"
              />
            </form>
          </div>
         
          <div class="right-area flex gap-15 right">
            <div class="search_headform mobionly">
              <button class="flex" @click="toggleClass('search')">
                <i class="icon search-icon" />
              </button>
             </div>
            <nuxt-link class="wishlists_icon" to="/user/wishlists">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-heart"
                viewBox="0 0 16 16"
              >
                <path
                  d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143c.06.055.119.112.176.171a3.12 3.12 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"
                />
              </svg>
            </nuxt-link>
            <nuxt-link to="/cart" class="cart-btn flex pos-rel h-40x gap-5">
              <span v-if="cartCount" class="cart-badge">
                {{ cartCount }}
              </span>
              <span class="title"
                ><svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  class="bi bi-bag"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"
                  />
                  </svg></span>
            </nuxt-link>
            <div class="toggle_btn" @click="toggleClass('other')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 7L4 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><path opacity="0.5" d="M20 12L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><path d="M20 17L4 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
  </div>
          </div>
         
  <div class="mobi_menu" :class="{ 'open': isClassAdded }">
    <nuxt-link
            v-for="(item, index) in headerLeft"
            :key="'mobleft_' +index"
            :to="getUrl(item)"
          >
            <span>
              {{ getTitle(item) }}
            </span>
          </nuxt-link>

          <nuxt-link
            v-for="(item, index) in headerRight"
            :key="'mobright_' +index"
            :to="getUrl(item)"
          >
            <span>
              {{ getTitle(item) }}
            </span>
          </nuxt-link>

          <!-- top -->
          <nuxt-link to="/user/profile">
                {{ $t("header.account") }}
              </nuxt-link>
            

              <nuxt-link to="/page/about-us">
                {{ $t("header.about") }}
              </nuxt-link>
             

              <nuxt-link to="/user/wishlists">
                {{ $t("header.wishList") }}
              </nuxt-link>
             
              <button
                aria-label="Logout"
                v-show="isLoggedIn"
                class="clear-btn"
                @click.prevent="loggingOut"
              >
                {{ $t("header.logout") }}
              </button>
           
            <div class="flex gap-5" v-if="!isLoggedIn">
              <template v-if="sellerSignUp">
                <nuxt-link to="/seller/register" class="flex gap-5">
                  {{ $t("date.bav") }}
                </nuxt-link>
              
              </template>

              <nuxt-link to="/login" class="flex gap-5">
                {{ $t("header.login") }}
              </nuxt-link>
             
              <nuxt-link to="/register" class="flex gap-5">
                {{ $t("header.register") }}
              </nuxt-link>
            </div>  
           
           
  </div>
        </div>
      </div>
    </div>
    <div class="bottom-area text-nowrap">
      <div class="container">
        <div class="flex sided">
          <nuxt-link
            v-for="(item, index) in headerLeft"
            :key="'left_' +index"
            :to="getUrl(item)"
          >
            <span>
              {{ getTitle(item) }}
            </span>
          </nuxt-link>

          <nuxt-link
            v-for="(item, index) in headerRight"
            :key="'right_' +index"
            :to="getUrl(item)"
          >
            <span>
              {{ getTitle(item) }}
            </span>
          </nuxt-link>
         
        </div>
      </div>
    </div>
  </header>
</template>
<script>
import outsideClick from "~/directives/outside-click";
import util from "~/mixin/util";
import { mapGetters, mapActions } from "vuex";
import SearchPopup from "../../components/SearchPopup";
import Banner from "../../components/Banner";
import Dropdown from "../../components/Dropdown";

export default {
  data() {
    return {
      isClassAdded: false,
      isSearchOpen: false,
      topBannerLoaded: false,
      isTopBannerClosed: true,
      dropdown: false,
      searchPopup: false,
      searchFocused: false,
      searchedText: "",
    };
  },
  computed: {
    headerLeft() {
      return this.headerLinks?.left || [];
    },
    headerRight() {
      return this.headerLinks?.right || [];
    },
    isPublic() {
      return parseInt(this.topBanner?.status) === this.status.PUBLIC;
    },
    isLoggedIn() {
      return this.$auth?.loggedIn || false;
    },
    cartCountCom() {
      return this.$auth?.user?.cart_count;
    },
    username() {
      return this.$auth?.user?.name?.split(" ")[0];
    },
    email() {
      return this.setting?.email;
    },
    phone() {
      return this.setting?.phone;
    },
    sellerSignUp() {
      return this.setting?.vendor_registration;
    },
    ...mapGetters("language", ["languages", "currentLanguage"]),
    ...mapGetters("common", [
      "site_setting",
      "setting",
      "topBanner",
      "headerLinks",
    ]),
    ...mapGetters("listing", ["searched"]),
    ...mapGetters("cart", ["cartCount"]),
  },
  watch: {
    cartCountCom(value) {
      this.setCartCount(value);
    },
    $route() {
      this.setQFromRoute();
      this.closeDropdown();
      this.isClassAdded = false;
    },
    searchedText() {
      if (!this.searchPopup && this.searchFocused) {
        this.emptySearchedSuggestion();
        this.openSearchPopup();
      }
    },
  },
  directives: { outsideClick },
  components: { Dropdown, Banner, SearchPopup },
  mixins: [util],
  methods: {
    toggleClass(target) {
    if (target === 'search') {
      this.isSearchOpen = !this.isSearchOpen;
    } else if (target === 'other') {
      this.isClassAdded = !this.isClassAdded;
    }
  },
   
    async selectedLanguage(data) {
      document.cookie =
        "currentLanguage=" +
        data.key +
        "; path=/; expires=" +
        365 * 60 * 60 * 24;
      location.reload();
    },
    topBannerClosed() {
      localStorage.setItem("topBannerClosed", true);
      this.isTopBannerClosed = true;
    },
    openSearchPopup() {
      if (this.searchedText.length > 0) {
        this.searchPopup = true;
      }
      this.searchFocused = true;
    },
    blurSearchInput() {
      this.searchFocused = false;
      this.closeSearchPopup();
    },
    closeSearchPopup() {
      setTimeout(() => {
        this.searchPopup = false;
      }, 800);
    },
    setQFromRoute() {
      this.searchedText = this.$route?.query?.q || "";
    },
    search() {
   
      if (
        this.searchedText &&
        (this.searchedText !== this.searched || this.$route.name !== "search")
      ) {
        this.$router.push({ path: `/search/?q=${this.searchedText}` });
        this.updateSearch(this.searchedText);
        console.log('searching:' + this.searchedText);
      }
    },
    async loggingOut() {
      try {
        await this.$auth.logout();
        this.closeDropdown();
        //this.emptyCartProduct()
      } catch (e) {
        return this.$nuxt.error(e);
      }
    },
    closeDropdown() {
      this.dropdown = false;
    },
    ...mapActions("language", ["setDefaultLanguage", "getLangData"]),
    ...mapActions("cart", ["emptyCartProduct", "setCartCount"]),
    ...mapActions("listing", ["updateSearch", "emptySearchedSuggestion"]),
    ...mapActions('user', ['setProfile', 'getUserToken']),
  },
  deactivated() {},
  activated() {},
  mounted() {
    this.setQFromRoute();
    this.updateSearch(this.searchedText);
    if (this.cartCountCom) {
      this.setCartCount(this.cartCountCom);
    }

    const self = this;
    this.$nextTick(() => {
      if (localStorage.getItem("topBannerClosed") !== null) {
        self.isTopBannerClosed = localStorage.getItem("topBannerClosed");
        self.topBannerLoaded = true;
      } else {
        self.isTopBannerClosed = false;
        self.topBannerLoaded = true;
      }
    });
  },
};
</script>

<style>
div .color-white {
    color: #fff !important;
}
.h1, .h2, .h3, .h4, .h5, .h6 {
    font-family: 'Noto Sans', sans-serif;
    color: #333 !important;
    font-weight: inherit;
}
.h3 {
    font-size: 1.5em !important;
    line-height: 1.4;
}
.h4 {
    font-size: 1.25em !important;
    line-height: 1.4;
}
.h5 { font-size: 1.1em; line-height: 1.5; font-weight: 600; }


.search-input > button i {
  width: 20.89px;
}
.search_headform form.search-input {
  min-width: 420px;
  border-radius: 30px;
  overflow: visible !important;
}
header .container-fluid.flex a.wishlists_icon {
  display: flex;
  align-items: center;
  margin-right: 8px;
}
header .top-wrapper .wrap .pos-rel {
  font-size: 11px;
}
header .top-wrapper .wrap {
  justify-content: end;
}
header .top-wrapper span {
  font-weight: 300;
  margin: 0 10px;
  font-size: 0.95em;
  opacity: 0.8;
}
header .top-wrapper a {
  font-size: 12px;
}
header .container-fluid.flex svg {
  width: 100% !important;
  height: 100%;
  color: #fff;
}
header .top-banner {
  display: none;
}
header .right-area i {
  filter: invert(45) brightness(60.5);
}
header .right-area button,
header .right-area .cart-btn {
  color: #fff;
}
header .container-fluid.flex {
  background-color: #fcb042;
  justify-content: space-between;
}
header .logo img {
  max-height: fit-content;
  max-width: 130px;
}
header {
  padding-top: 0 !important;
}
header .container-fluid.flex {
  margin: 0;
  padding-top: 10px;
  padding-bottom: 10px;
}
header:after,
header .top-banner {
  padding-bottom: 0;
}
.search-input > button {
  background: #fcb042 !important;
  height: 35px !important;
  margin: 4px;
  border-radius: 50%;
  width: 35px;
  align-items: center;
  justify-content: center;
}
header .top-wrapper {
  background: #222529;
  color: #fff;
  padding: 6px 0;
}
header .top-wrapper i {
  filter: invert(1);
}
.search-input input:focus {
  box-shadow: 0 0 1px 1px #a0a0a0;
  box-shadow: 0 0 1px 1px #fcb042;
}
header .bottom-area > div a span {
  border-bottom: 1px solid rgba(252, 176, 66, 0);
  font-size: 12px;
  font-weight: 600;
  color: #424242;
}
header .bottom-area > div a:hover span {
  border-bottom: 1px solid #fcb042;
}

header .bottom-area > div a:hover {
  background: transparent !important;
}
header .right-area .cart-badge {
  background: #000000 !important;
}
header .bottom-area > div > .flex {
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
}
header .bottom-area > div > .flex a {
  padding: 0 10px;
}
.br-primary.outline-btn.btn-lg {
  background: #fcb042;
  border: 0;
  width: fit-content;
}

:root {
  --primary-color: #fcb042;
  --primary-hover-color: #fcb042;
}
.page-title {
  color: #fcb042;
}

.contact-wrapper p {
  font-size: 16px !important;
  margin-top: 5px !important;
}
.contact-wrapper h1.page-title {
  font-size: 28px;
  margin-top: 30px;
  font-weight: 400;
}
.contact-wrapper .contact-form,
.contact-wrapper .contact-info {
  border: 0;
  border-radius: 0;
}
.contact-wrapper .contact-form {
  border-right: 1px solid #ddd;
}
.contact-wrapper .contact-info {
  padding-left: 15px;
}
.contact-wrapper > .flex {
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
}
.product-list .left-area .sticky .sidebar button.outline-btn {
  background: #fcb042;
  border: 0 !important;
}
.pagination {
  margin: 30px auto 20px !important;
  float: unset;
  width: fit-content;
}

#add-to-cart{font-size: 1em;text-transform: uppercase;font-weight: 700;}
.product-detail .product-main button{border-radius: 0;  padding: 10px 20px;}
.product-detail .product-main .quantity-area button {
    padding: inherit;
}
.mobi_menu, .toggle_btn{display: none; width: 24px;}
.mobi_menu { position: fixed; visibility: visible; opacity: 1; transform: translateY(0); height: 100vh; z-index: 499; overflow-x: hidden; overflow-y: auto; border: 2px solid transparent; width: 100%; left: 0; top: 85px; background: #1d1e20; }
.mobi_menu a { color: #fff; display: block; font-weight: 500; padding: 7px 15px; font-size: 14px; border-bottom: 1px solid #5f5f5f; text-transform: uppercase; }
.mobi_menu .flex.gap-5 { display: block; }

.subscription-wrapper form span.error {position: absolute;}
.search_headform.mobionly{display: none;}
.search_headform.search_open { display: block; width: 100%;position: fixed; z-index: 30; left: 0; top: 0; background: #000000a6; min-height: 70px;     padding: 60px 15px 30px;}
.search_headform.search_open form.search-input { min-width: 100%; margin: 0; }
.search_headform button.close_form { width: 25px; height: 25px !important; background: var(--primary-color); border-radius: 6px; color: #fff; font-size: 14px; position: absolute; right: 15px; top: 15px; display: none; }
header div.bottom-area a.nuxt-link-exact-active.nuxt-link-active { border-bottom: 1px solid var(--primary-color); background-color: transparent;}
header div.pos-rel a.nuxt-link-exact-active.nuxt-link-active { color: var(--primary-color); background-color: transparent;}

@media only screen and (max-width: 767px) {
  .search_headform button.close_form{display: flex;}
.search_headform.mobionly{display:block;}
.search_headform, header .top-wrapper button.clear-btn{display: none;}
.mobi_menu button { color: #fff; padding: 0 15px; }
.search_headform.mobionly button i.icon.search-icon { filter: sepia(1) brightness(8.5); opacity: 1; height: 25px; width: 27px; }
  div .search_headform form.search-input { position: relative; overflow: visible;}
  header .top-wrapper .flex.gap-5, header .top-wrapper .pos-rel a, header .top-wrapper .pos-rel span{ display: none; }
  header .top-wrapper .pos-rel a.nuxt-link-active { display: block; font-size: 10px;}
  header div.mobi_menu.open a.nuxt-link-exact-active.nuxt-link-active { border-bottom: 1px solid var(--primary-color); background-color: var(--primary-color);         color: #fff;}
  header .top-wrapper .wrap.flex.sided { justify-content: center;}
  header .bottom-area{display: none;}
  div header .logo img { max-width: 70px;}
 .toggle_btn{display: block;margin-left: 10px;}
 .mobi_menu.open{display: block;}

}
@media only screen and (min-width: 992px){
  .pop-over-content .category-wrapper .item {
    width: calc(33.285% - 15px) !important;
  }
  .search-product-tile .item {
    display: flex;
    width: calc(100.33% - 15px) !important;
  }
}

</style>
