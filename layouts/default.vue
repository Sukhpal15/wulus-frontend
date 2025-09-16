<template>
  <div :class="routeName">
    <transition
      name="fade"
      mode="out-in"
    >
      <div
        v-if="popupWrapperVisible"
        class="popup-banner-wrapper"
      >
        <banner
          class="popup-banner"
          :banner="popupBanner"
          v-outside-click="bannerClosed"
          @close="closedPermanently"
          @clicked="closedPermanently"
        />
      </div>
    </transition>
    <Header
      @going-next="goingNext"
    />
    <main>
      <Nuxt
        :nuxt-child-key="componentId"
      />
    </main>
    <Footer/>

    <transition name="fade" mode="out-in">
      <toast-message
        v-if="toastMessageStatus"
        :is-error="toastError"
        @hide="hideToast"
        :message="toastMessage"
      />
    </transition>

    <pop-over
      v-if="!isCookieBannerClosed"
      class="cookie-banner"
      elem-id="cookie-pop-over"
      :layer-on-responsive="false"
      :layer="false"
    >
      <template v-slot:content>
        <div class="flex gap-15">
          <p class="f-9">{{ $t('date.cb') }}</p>
          <button @click.prevent="closeCookieBanner" class="outline-btn plr-15">{{ $t('date.gi') }}</button>
        </div>
      </template>
    </pop-over>
  </div>
</template>

<script>
import Header from '~/layouts/partials/Header.vue'
import Footer from '~/layouts/partials/Footer.vue'
import ToastMessage from '~/components/ToastMessage.vue'
import { mapGetters, mapActions} from 'vuex'
import outsideClick from '~/directives/outside-click'
import Banner from "~/components/Banner";
import metaHelper from "~/mixin/metaHelper";
import util from "~/mixin/util";
import PopOver from "~/components/PopOver";
// import { defaultMetaTags, urlSpecificMetaTags } from '~/plugins/metaTags.js';
import { metaTags, defaultMetaTag } from '~/plugins/metaTags.js';

export default {
  head() {
    const currentPath = this.$route.path;
    const currentMetaTag = metaTags.find(tag => tag.path === currentPath) || defaultMetaTag;
    const canonicalUrl = process.env.BASE_URL + (this.$route.fullPath || this.$route.path);

    return {
      // title: currentMetaTag.metaTitle,
      meta: [
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        // { hid: 'description', name: 'description', content: currentMetaTag.metaDescription },
        { hid: 'keywords', name: 'keywords', content: currentMetaTag.keywords },
        // { hid: 'title', name: 'title', content: currentMetaTag.metaTitle },

        { property: 'og:url', content: canonicalUrl },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Best Online Store for IT Products & Industrial Equipment' },
        { property: 'og:description', content: 'Explore the best E-commerce marketplace for IT products and industrial equipment at Wulus. Shop now at this online store for top-quality supplies and more!' },
        { property: 'og:image', content: 'https://wulus.com/WULUS_vs2.png' },
      ],
      link: [
      {  rel: 'icon', type: 'image/png', sizes: '32x32', href: 'favicon.png' }
      ],
      link: [
        {
          rel: 'canonical',
          href: canonicalUrl
        }
      ],
     
      script: [  
        {
          type: 'application/ld+json',
          json: {
            "@context": "https://schema.org/",
            "@type": "WebSite",
            "name": "WULUS",
            "url": "https://wulus.com/",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "{search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }
        },
        {
          type: 'application/ld+json',
          json: {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "WULUS",
            "image": "https://wulus.com/WULUS_vs2.png",
            "@id": "",
            "url": "https://wulus.com/",
            "telephone": "1-800-290-5630",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "707 S. Grady Way Suite 600",
              "addressLocality": "Renton, WA",
              "addressRegion": "WA",
              "postalCode": "98057",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 47.4717992,
              "longitude": 122.211571
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday"
              ],
              "opens": "08:00",
              "closes": "05:00"
            },
            "sameAs": [
              "https://www.facebook.com/WULUS1",
              "https://www.instagram.com/wulus123/",
              "https://www.linkedin.com/company/wulus/",
              "https://www.youtube.com/channel/UCZfyA26bQzm_HXYHd_v2ROA"
            ]
          }
        }
      ]
    
    };
  },
  mixins: [util, metaHelper],
  data() {
    return {
      isCookieBannerClosed: true,
      componentId: null,
      loading: false,
      scrollPosition: 0,
      isPopupWrapperVisible: false
    }
  },
  components: {
    PopOver,
    Banner,
    Header,
    Footer,
    ToastMessage
  },
  directives: {
    outsideClick
  },
  watch: {},
  computed: {
    popupWrapperVisible() {
      return this.isPopupWrapperVisible && parseInt(this.popupBanner?.status) === 1
    },
    routeName() {
      return this.$route?.name?.split('___')[0] || 'error'
    },
    ...mapGetters('user', ['profile']),
    ...mapGetters('error', ['error']),
    ...mapGetters('language', ['currentLanguage']),
    ...mapGetters('common', ['setting', 'site_setting', 'popupBanner',
      'toastMessage', 'toastError', 'toastMessageStatus']),
  },
  methods: {
    closeCookieBanner(){
      localStorage.setItem('cookieBannerClosed', true)
      this.isCookieBannerClosed = true
    },
    initializeGoogleAnalytics(gaId) {
      // Initialize Google Analytics
      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      gtag('js', new Date());
      gtag('config', gaId);
    },
    goingNext({id, url}) {
      this.componentId = id + '-' + Date.now()
      this.$router.push({path: url})
    },
    closedPermanently() {
      localStorage.setItem('popupBannerClosed', true)
      this.bannerClosed()
    },
    bannerClosed() {
      this.isPopupWrapperVisible = false
      document.body.classList.remove('no-scroll')
    },
    ...mapActions('cart', ['setCartCount']),
    ...mapActions('common', ['hideToast', 'getRequest']),
    ...mapActions('error', ['emptyError']),
    ...mapActions('user', ['setProfile', 'getUserToken']),
  },
  async mounted() {
    document.body.classList.add(this.currentLanguage?.direction || 'ltr')

    if (this.site_setting?.primary_color) {
      document.documentElement.style.setProperty('--primary-color', this.site_setting.primary_color)
      document.documentElement.style.setProperty('--primary-hover-color', this.site_setting.primary_hover_color)
    }
    if (!this.profile) {
      if(!process.env.apiBase.trim()){
        this.$axios.defaults.baseURL = window.location.origin + '/'
      }

      try {
        this.loading = true
        const data = await this.getRequest({
          params: {
            user_token: await this.getUserToken()
          },
          api: 'profile',
          requiredToken: true
        })

        if (data?.status === 200) {

          if(data?.data?.is_logged_in){
            await this.$auth.setUser(data.data)
          }

          this.setCartCount(data.data?.cart_count)
          this.setProfile(data)
        }

        this.loading = false
      } catch (e) {
        await this.$auth.logout()
        this.loading = false
        return this.$nuxt.error(e)
      }
    }

    this.isCookieBannerClosed = !this.setting?.cookie_banner || localStorage.getItem('cookieBannerClosed', false)

    if (!localStorage.getItem('popupBannerClosed', false) && parseInt(this.popupBanner?.status) === this.status.PUBLIC) {
      document.body.classList.add('no-scroll')
      this.isPopupWrapperVisible = true
    }

    if(this.setting?.enable_ga){
      const script = document.createElement('script');
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + this.setting?.ga_id;
      script.async = true;
      document.head.appendChild(script);
      script.onload = () => {
        this.initializeGoogleAnalytics(this.setting?.ga_id);
      };
    }
  }
}
</script>

<style lang="stylus">
main
  min-height 400px

.error
  main
    min-height 300px

@media only screen and (max-width: 768px)
  main
    min-height 400px
</style>

