<template>
  <div>
    <subscription />
    <div>
         <GoToTopButton />
      </div>
    <footer class="link-hover">
      <div class="top-area section pb-0">
        <div class="container">
          <ul class="table-tree">
            <footer-tree-node
              v-for="value in categories"
              :node="value"
              :key="value.id"
            />
          </ul>
        </div>
        <!--container-->
      </div>

      <div class="bottom-area section pb-0">
        <div class="container">
          <div class="row">
            <div class="col-lg-4 col-md-6 mb-15">
              <div class="">
                <nuxt-link to="/" class="logo">
                  <img
                    :src="imageURL({ image: site_setting.footer_logo })"
                    :alt="$t('footer.siteLogo')"
                    height="50"
                    width="50"
                  />
                </nuxt-link>
                <p class="footer_p_pad">
                  WULUS is an eCommerce platform for all Industrial and MRO equipments and supplies with personalized procurement support for local businesses.
                </p>
              </div>
            </div>
            <div class="col-lg-2 col-md-6 mb-15 footerLinks">
              <div class="bold mb-15">
                {{ $t("footer.usefulLinks") }}
              </div>
              <nuxt-link to="/"> Home </nuxt-link>
              <nuxt-link to="/user/profile"> My Account </nuxt-link>
              <nuxt-link
                :to="pageLink(item)"
                v-for="(item, i) in services"
                :key="i"
              >
                {{ item.title }}
              </nuxt-link>
            </div>

            <div class="col-lg-2 col-md-6 mb-15 footerLinks">
              <div class="bold mb-15">
                {{ $t("footer.about") }}
              </div>
              <nuxt-link
                :to="pageLink(item)"
                v-for="(item, i) in about"
                :key="i"
              >
                {{ item.title }}
              </nuxt-link>
            </div>

            <!--div class="col-lg-3 col-md-6 payment mb-20 mb-sm-15">
              <h4 class="bold mb-15">
                {{ $t('footer.payment') }}
              </h4>
              <div class="payment-icons">
                <a :href="item.link"
                   target="_blank"
                   v-for="(item, i) in payment"
                   :key="i"
                >
                  <lazy-image
                    :data-src="imageURL(item)"
                    :alt="item.title"
                    :title="item.title"
                  />
                </a>
              </div>

            </div>-->

            <div class="col-lg-4 col-md-6 mb-15 mb-xs">
              <div class="contact-info-footer pos-rel">
                <div class="bold mb-15">Contact Info</div>
                <div class="flex">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      version="1.1"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      width="16"
                      height="16"
                      x="0"
                      y="0"
                      viewBox="0 0 24 24"
                      style="enable-background: new 0 0 512 512"
                      xml:space="preserve"
                      fill-rule="evenodd"
                      class=""
                    >
                      <g
                        transform="matrix(1.09,0,0,1.09,-1.0800000429153425,-1.08)"
                      >
                        <path
                          d="M12 1.25c-3.723 0-6.75 3.054-6.75 6.821 0 1.276.562 2.859 1.38 4.438 1.801 3.477 4.801 6.979 4.801 6.979a.75.75 0 0 0 1.138 0s3-3.502 4.801-6.979c.818-1.579 1.38-3.162 1.38-4.438 0-3.767-3.027-6.821-6.75-6.821zm0 1.5c2.9 0 5.25 2.387 5.25 5.321 0 1.466-.93 3.376-2.004 5.157-1.152 1.91-2.5 3.664-3.246 4.592-.746-.928-2.094-2.682-3.246-4.592C7.68 11.447 6.75 9.537 6.75 8.071 6.75 5.137 9.1 2.75 12 2.75z"
                          fill="#fcb042"
                          opacity="1"
                          data-original="#000000"
                          class=""
                        ></path>
                        <path
                          d="M12 5.25a2.751 2.751 0 0 0 0 5.5 2.751 2.751 0 0 0 0-5.5zm0 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM16.784 17.377c.813.244 1.483.546 1.946.9.3.228.52.451.52.723 0 .16-.091.305-.219.45-.212.239-.527.454-.917.654-1.378.705-3.606 1.146-6.114 1.146s-4.736-.441-6.114-1.146c-.39-.2-.705-.415-.917-.654-.128-.145-.219-.29-.219-.45 0-.272.22-.495.52-.723.463-.354 1.133-.656 1.946-.9a.75.75 0 0 0-.432-1.437c-1.238.373-2.2.884-2.778 1.449-.508.495-.756 1.049-.756 1.611 0 .702.397 1.402 1.204 1.986C5.87 22.01 8.714 22.75 12 22.75s6.13-.74 7.546-1.764c.807-.584 1.204-1.284 1.204-1.986 0-.562-.248-1.116-.756-1.611-.578-.565-1.54-1.076-2.778-1.449a.75.75 0 0 0-.432 1.437z"
                          fill="#fcb042"
                          opacity="1"
                          data-original="#000000"
                          class=""
                        ></path>
                      </g>
                    </svg>
                  </span>
                  <div>
                    {{ address }}
                  </div>
                </div>

                <div class="flex">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      version="1.1"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      width="16"
                      height="16"
                      x="0"
                      y="0"
                      viewBox="0 0 473.806 473.806"
                      style="enable-background: new 0 0 512 512"
                      xml:space="preserve"
                      class=""
                    >
                      <g>
                        <path
                          d="M374.456 293.506c-9.7-10.1-21.4-15.5-33.8-15.5-12.3 0-24.1 5.3-34.2 15.4l-31.6 31.5c-2.6-1.4-5.2-2.7-7.7-4-3.6-1.8-7-3.5-9.9-5.3-29.6-18.8-56.5-43.3-82.3-75-12.5-15.8-20.9-29.1-27-42.6 8.2-7.5 15.8-15.3 23.2-22.8 2.8-2.8 5.6-5.7 8.4-8.5 21-21 21-48.2 0-69.2l-27.3-27.3c-3.1-3.1-6.3-6.3-9.3-9.5-6-6.2-12.3-12.6-18.8-18.6-9.7-9.6-21.3-14.7-33.5-14.7s-24 5.1-34 14.7l-.2.2-34 34.3c-12.8 12.8-20.1 28.4-21.7 46.5-2.4 29.2 6.2 56.4 12.8 74.2 16.2 43.7 40.4 84.2 76.5 127.6 43.8 52.3 96.5 93.6 156.7 122.7 23 10.9 53.7 23.8 88 26 2.1.1 4.3.2 6.3.2 23.1 0 42.5-8.3 57.7-24.8.1-.2.3-.3.4-.5 5.2-6.3 11.2-12 17.5-18.1 4.3-4.1 8.7-8.4 13-12.9 9.9-10.3 15.1-22.3 15.1-34.6 0-12.4-5.3-24.3-15.4-34.3l-54.9-55.1zm35.8 105.3c-.1 0-.1.1 0 0-3.9 4.2-7.9 8-12.2 12.2-6.5 6.2-13.1 12.7-19.3 20-10.1 10.8-22 15.9-37.6 15.9-1.5 0-3.1 0-4.6-.1-29.7-1.9-57.3-13.5-78-23.4-56.6-27.4-106.3-66.3-147.6-115.6-34.1-41.1-56.9-79.1-72-119.9-9.3-24.9-12.7-44.3-11.2-62.6 1-11.7 5.5-21.4 13.8-29.7l34.1-34.1c4.9-4.6 10.1-7.1 15.2-7.1 6.3 0 11.4 3.8 14.6 7l.3.3c6.1 5.7 11.9 11.6 18 17.9 3.1 3.2 6.3 6.4 9.5 9.7l27.3 27.3c10.6 10.6 10.6 20.4 0 31-2.9 2.9-5.7 5.8-8.6 8.6-8.4 8.6-16.4 16.6-25.1 24.4-.2.2-.4.3-.5.5-8.6 8.6-7 17-5.2 22.7l.3.9c7.1 17.2 17.1 33.4 32.3 52.7l.1.1c27.6 34 56.7 60.5 88.8 80.8 4.1 2.6 8.3 4.7 12.3 6.7 3.6 1.8 7 3.5 9.9 5.3.4.2.8.5 1.2.7 3.4 1.7 6.6 2.5 9.9 2.5 8.3 0 13.5-5.2 15.2-6.9l34.2-34.2c3.4-3.4 8.8-7.5 15.1-7.5 6.2 0 11.3 3.9 14.4 7.3l.2.2 55.1 55.1c10.3 10.2 10.3 20.7.1 31.3zM256.056 112.706c26.2 4.4 50 16.8 69 35.8s31.3 42.8 35.8 69c1.1 6.6 6.8 11.2 13.3 11.2.8 0 1.5-.1 2.3-.2 7.4-1.2 12.3-8.2 11.1-15.6-5.4-31.7-20.4-60.6-43.3-83.5s-51.8-37.9-83.5-43.3c-7.4-1.2-14.3 3.7-15.6 11s3.5 14.4 10.9 15.6zM473.256 209.006c-8.9-52.2-33.5-99.7-71.3-137.5s-85.3-62.4-137.5-71.3c-7.3-1.3-14.2 3.7-15.5 11-1.2 7.4 3.7 14.3 11.1 15.6 46.6 7.9 89.1 30 122.9 63.7 33.8 33.8 55.8 76.3 63.7 122.9 1.1 6.6 6.8 11.2 13.3 11.2.8 0 1.5-.1 2.3-.2 7.3-1.1 12.3-8.1 11-15.4z"
                          fill="#fcb042"
                          opacity="1"
                          data-original="#000000"
                          class=""
                        ></path>
                      </g>
                    </svg>
                  </span>
                  <div>
                    <a :href="`tel:${phone}`">
                      {{ phone }}
                    </a>
                  </div>
                </div>

                <div class="flex">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      version="1.1"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      width="16"
                      height="16"
                      x="0"
                      y="0"
                      viewBox="0 0 512 512"
                      style="enable-background: new 0 0 512 512"
                      xml:space="preserve"
                      class=""
                    >
                      <g>
                        <path
                          d="M467 76H45C20.238 76 0 96.149 0 121v270c0 24.86 20.251 45 45 45h422c24.762 0 45-20.149 45-45V121c0-24.857-20.248-45-45-45zm-6.91 30L267.624 299.094c-5.864 5.882-17.381 5.886-23.248 0L51.91 106h408.18zM30 385.485v-258.97L159.065 256 30 385.485zM51.91 406l128.334-128.752 42.885 43.025c17.574 17.631 48.175 17.624 65.743 0l42.885-43.024L460.09 406H51.91zM482 385.485 352.935 256 482 126.515v258.97z"
                          fill="#fcb042"
                          opacity="1"
                          data-original="#000000"
                          class=""
                        ></path>
                      </g>
                    </svg>
                  </span>
                  <div>
                    <a :href="`mailto:${contactEmail}`">
                      {{ contactEmail }}
                    </a>
                  </div>
                </div>

                <!-- <div class="flex">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      version="1.1"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      width="16"
                      height="16"
                      x="0"
                      y="0"
                      viewBox="0 0 443.294 443.294"
                      style="enable-background: new 0 0 512 512"
                      xml:space="preserve"
                      class=""
                    >
                      <g>
                        <path
                          d="M221.647 0C99.433 0 0 99.433 0 221.647s99.433 221.647 221.647 221.647 221.647-99.433 221.647-221.647S343.861 0 221.647 0zm0 415.588c-106.941 0-193.941-87-193.941-193.941s87-193.941 193.941-193.941 193.941 87 193.941 193.941-87 193.941-193.941 193.941z"
                          fill="#fcb042"
                          opacity="1"
                          data-original="#000000"
                          class=""
                        ></path>
                        <path
                          d="M235.5 83.118h-27.706v144.265l87.176 87.176 19.589-19.589-79.059-79.059z"
                          fill="#fcb042"
                          opacity="1"
                          data-original="#000000"
                          class=""
                        ></path>
                      </g>
                    </svg>
                  </span>
                  <div>Mon - Fri / 8:00AM - 5:00PM PST</div>
                </div> -->
              </div>
              <!--h4 class="bold mb-15">
                {{ $t('footer.social') }}
              </h4-->
              <div class="social-links-footer">
                <a
                  :href="item.link"
                  target="_blank"
                  v-for="(item, i) in social"
                  :key="i"
                >
                  <lazy-image
                    :data-src="imageURL(item)"
                    :alt="item.title"
                    :title="item.title"
                  />
                  <!--{{item.title}}-->
                </a>
              </div>
            </div>
          </div>
          <!--row-->
          <p class="ptb-15 mt-10 b-t center-text">
            © {{ getYear }} - {{ site_setting.copyright_text }}
          </p>
        </div>
        <!--container-->
      </div>
      
    </footer>
  </div>
</template>

<script>
import util from "~/mixin/util";
import addressHelper from "~/mixin/addressHelper";
import { mapGetters } from "vuex";
import LazyImage from "../../components/LazyImage";
import Subscription from "../../components/Subscription";
import TreeNode from "../../components/TreeNode";
import FooterTreeNode from "../../components/FooterTreeNode";
import GoToTopButton from '~/components/GoToTopButton.vue';

export default {
  data() {
    return {};
  },
  mixins: [util, addressHelper],
  components: { FooterTreeNode, TreeNode, Subscription, LazyImage, GoToTopButton},
  computed: {
    address() {
      return this.setting?.address_1;
    },
    contactEmail() {
      return this.setting?.email;
    },
    phone() {
      return this.setting?.phone;
    },
    ...mapGetters("common", [
      "site_setting",
      "categories",
      "services",
      "about",
      "payment",
      "social",
      "setting",
    ]),
  },
};
</script>

<style>
footer .bold{    font-family: 'Noto Sans', sans-serif;}
</style>
