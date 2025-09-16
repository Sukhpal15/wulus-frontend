<!-- components/YourComponent.vue -->
<template>
    <div>
      <div class="tab">
        <button
          :class="{ 'tablinks': true, 'active': activeCity === 'London' }"
          @click="openCity('London')"
        >
        Description
        </button>
        <button
          :class="{ 'tablinks': true, 'active': activeCity === 'Paris' }"
          @click="openCity('Paris')"
        >
        Additional information
        </button>
       
      </div>
  
      <div
        :id="city"
        class="tabcontent"
        :class="{ 'active': activeCity === 'London' }"
      >
        <p v-if="activeCity === 'London'">
            <client-only>
              <span
                  v-dompurify-html="description"
                ></span>
                <div v-if="sku" class="two-sided mb-15">
                      <h6 class="left">
                        {{ $t("product.sku") }}
                      </h6>
                      <div class="right">
                        
                          {{ sku }}
                        
                      </div>
                </div>
                <div  v-if="vendor" class="two-sided mb-15">
                      <h6 class="left">
                        {{ $t("product.manufacturer") }}
                      </h6>
                      <div class="right">
                        
                          {{ vendor }}
                       
                      </div>
                    </div>
                    <div  v-if="vendorCode" class="two-sided mb-15">
                      <h6 class="left">
                        {{ $t("product.manufacturerCode") }}
                      </h6>
                      <div class="right">
                        
                          {{ vendorCode }}
                       
                      </div>
                    </div>
              </client-only>
        </p>
        <p v-else-if="activeCity === 'Paris'">
              
                <div v-if="bundleDeal" class="two-sided mb-15">
                      <h6 class="left">
                        {{ $t("product.bundleDeal") }}
                      </h6>
                      <div class="right bundle-deal">
                        {{ bundleDeal.title }}
                      </div>
                    </div>
                    <div  v-if="attribute_1_value" class="two-sided mb-15">
                      <h6 class="left">
                       Brand
                      </h6>
                      <div class="right">
                        
                          {{ attribute_1_value }}
                       
                      </div>
                    </div>
                    
                    
                    <div  v-if="categories" class="two-sided mb-15">
                      <h6 class="left">
                        Category
                      </h6>
                      <div class="right">
                        
                          {{ categories }}
                       
                      </div>
                    </div>
                    <div v-if="height" class="two-sided mb-15">
                        <h6 class="left">Height</h6>
                        <div class="right">
                          {{ height }}
                        </div>
                      </div>


                    <div  v-if="weight" class="two-sided mb-15">
                      <h6 class="left">
                        weight
                      </h6>
                      <div class="right">
                        
                          {{ weight }} lbs
                       
                      </div>
                    </div>
                    <div  v-if="attribute_2_value" class="two-sided mb-15">
                      <h6 class="left">
                        Mfg Number
                      </h6>
                      <div class="right">
                        
                          {{ attribute_2_value }}
                       
                      </div>
                    </div>
                    <div  v-if="attribute_3_value" class="two-sided mb-15">
                      <h6 class="left">
                        UNSPSC
                      </h6>
                      <div class="right">
                        
                          {{ attribute_3_value }}
                       
                      </div>
                    </div>
                    <div  v-if="attribute_4_value" class="two-sided mb-15">
                      <h6 class="left">
                        TAA Compliant
                      </h6>
                      <div class="right">
                        
                          {{ attribute_4_value }}
                       
                      </div>
                    </div>
                    <div  v-if="attribute_5_value" class="two-sided mb-15">
                      <h6 class="left">
                        Energy Star
                      </h6>
                      <div class="right">
                        
                          {{ attribute_5_value }}
                       
                      </div>
                    </div>
                    <div  v-if="attribute_6_value" class="two-sided mb-15">
                      <h6 class="left">
                        PROP 65
                      </h6>
                      <div class="right">
                        
                          {{ attribute_6_value }}
                       
                      </div>
                    </div>
                    <div  v-if="attribute_color" class="two-sided mb-15">
                      <h6 class="left">
                        Color
                      </h6>
                      <div class="right">
                        
                          {{ attribute_color }}
                       
                      </div>
                    </div>
                    <div  v-if="attribute_warranty_value" class="two-sided mb-15">
                      <h6 class="left">
                        Attribute Warranty Value
                      </h6>
                      <div class="right">
                        
                          {{ attribute_warranty_value }}
                       
                      </div>
                    </div>
               
        </p>
      </div>
    </div>
  </template>
  
  <script>
import { mapGetters, mapActions } from "vuex";


  export default {
    name: "ProductTab",
  //   props: {
  //   description: String,
  // },
    data() {
      return {
        activeCity: 'London',
        city: 'London',
        descriptionExpand: false,
      };
    },
   
computed: {
  attribute_3_value(){
    return this.product?.attribute_3_value || null;
  },
  attribute_4_value(){
    return this.product?.attribute_4_value || null;
  },
  attribute_5_value(){
    return this.product?.attribute_5_value || null;
  },
  attribute_6_value(){
    return this.product?.attribute_6_value || null;
  },
  attribute_color(){
    return this.product?.attribute_color || null;
  },
  attribute_inventory_number(){
    return this.product?.attribute_inventory_number || null;
  },
  attribute_warranty_value(){
    return this.product?.attribute_warranty_value || null;
  },
  attribute_2_value(){
    return this.product?.attribute_2_value || null;
  },
  categories(){
    return this.product?.categories || null;
  },
  attribute_1_value(){
    return this.product?.attribute_1_value || null;
  },
  height(){
    return this.product?.height || null;
  },
  weight(){
    return this.product?.weight || null;
  },
  
    description() {
      return this.product?.description || null;
    },
    overview() {
      return this.product?.overview || null;
    },
    reviewCount() {
      return this.product?.review_count || 0;
    },
    productRating() {
      return this.product?.rating || 0;
    },
    productImage() {
      return this.product?.image || null;
    },
    productImageList() {
      return this.product?.images || null;
    },
    timeDifference() {
      const len = this.product.id.toString()?.length;
      let highest = "";
      for (let i = 1; i <= len; i++) {
        highest += "9";
      }
      return ((this.product.id / highest) * 100).toFixed(2);
    },
    endTime() {
      return this.product?.end_time || null;
    },
    productId() {
      return this.$route.params.id;
    },
    statusPublic() {
      return parseInt(this.product?.status) === 1;
    },
    category() {
      return this.product?.category;
    },
    currentCategories() {
      return this.product?.current_categories;
    },
    productTitle() {
      return this.product?.title || "";
    },
    preparedSlug() {
      return this.categoryData
        ?.map((i) => {
          return { title: i.title, link: this.categoryLink(i) };
        })
        ?.reverse();
    },
    categoryData() {
      return this.product?.category_data;
    },
    productSlug() {
      return this.product?.slug;
    },
    bundleDeal() {
      return this.product?.bundle_deal;
    },
    isInStock() {
      return this.optionChange
        ? this.productInventory?.quantity > 0
        : this.product.in_stock;
    },
    inStock() {
      return this.isInStock
        ? this.$t("detail.inStock")
        : this.$t("detail.outOfStock");
    },
    vouchers() {
      return this.product?.vouchers;
    },
    brand() {
      return this.product?.brand?.title || "";
    },
    sku() {
      return this.product?.sku;
    },
    vendor() {
      return this.product?.vendor;
    },
    vendorCode() {
      return this.product?.attribute_2_value;
    },
    ...mapGetters("common", ["currencyIcon", "currencyPosition", "setting"]),
    ...mapGetters("detail", ["product"]),
  },

    methods: {
      openCity(cityName) {
        this.activeCity = cityName;
        this.city = cityName;
      },
      descriptionToggle() {
      this.descriptionExpand = !this.descriptionExpand;
    },
    },
  };
  </script>
  
  <style scoped>
.tab button { font-weight: 700; color: #818692 !important; text-transform: uppercase; background: transparent!important; border: none!important; border-bottom: 2px solid transparent!important; padding: 7px 0!important; border-radius: 0!important; margin-right: 35px; }
.tab button.active { border-color: #222529 !important;color: #222529 !important; }
.tabcontent { border: 1px solid#ddd; padding: 20px; }
.tabcontent h2 { font-size: 1.4286em; line-height: 1.4; font-weight: 400; margin-bottom: 1.0714em; }
.tabcontent p { font-size: 14px; font-weight: 400; letter-spacing: 0.005em; line-height: 1.9; }
.two-sided { display: none;}
div#Paris .two-sided { display: flex;}
div#London p .two-sided { display: flex; margin-top: 20px; }

  </style>
  