<template>
  <div>
    <!-- Conditionally show Featured Categories -->
    <div v-if="isCategoriesPage" class="mtb-30">
      <h1 class="h4 center-text mt-20 mt-sm-15">Featured Categories</h1>
      <div class="container-fluid ptb-20 ptb-sm-15 flow-hidden" type="subCategory">
        <div class="mlr--5">
          <div class="pos-rel">
            <div>
              <div class="category-tile-wrapper">
                <router-link
                  v-for="(category, index) in featuredCategories"
                  :key="category.id"
                  :to="`/all/${category.slug}`"
                  class="block page-link category-tile"
                  :title="category.title"
                >
                  <div class="img-wrapper">
                    <img
                      :alt="category.title"
                      :title="category.title"
                      height="50"
                      width="50"
                      loading="lazy"
                      class="lazy-img"
                      :src="`https://admin.wulus.com/uploads/thumb-${category.image}`"
                      data-loaded="true"
                      style="opacity: 1;"
                    />
                  </div>
                  <h2 class="h5 item-title ellipsis">{{ category.title }}</h2>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h1 class="h4 center-text mt-20 mt-sm-15">All Categories</h1>
      <category-listing-layout
        :sub-categories-map="subCategoriesMap"
        type="subCategory"
      />
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import CategoryListingLayout from "~/components/CategoryListingLayout";
import global from '~/mixin/global';

export default {
  middleware: ['common-middleware'],
  components: {
    CategoryListingLayout
  },
  head() {
    return {
      title: 'E-commerce Marketplace for IT, Industrial & MRO Products | WULUS ',
      meta: [
        {
          hid: 'title',
          name: 'title',
          content: 'E-commerce Marketplace for IT, Industrial & MRO Products | WULUS'
        },
        {
          hid: 'description',
          name: 'description',
          content: 'Find a comprehensive range of IT, Industrial, and MRO products at Wulus. All products specially tailored to meet your business needs.'
        }
      ]
    };
  },
  data() {
    return {
      featuredCategories: [
        {
          title: "Janitorial & Maintenance",
          image: "category-1710397961-3.png",
          slug: "janitorial-maintenance",
          id: 462
        },
        {
          title: "Lubricants, Coolants & Fluids",
          image: "category-1710506992-2.jpg",
          slug: "lubricants-coolants-fluids",
          id: 1351
        },
        {
          title: "Fleet Maintenance",
          image: "category-1710505962-4.jpg",
          slug: "fleet-maintenance",
          id: 1133
        },
        {
          title: "Plumbing & Pumps",
          image: "category-1710398142-3.png",
          slug: "plumbing-pumps",
          id: 465
        },
        {
          title: "Fasteners & Hardware",
          image: "category-1710398386-2.png",
          slug: "fasteners-hardware",
          id: 469
        },
        {
          title: "Cleaning Supplies",
          image: "category-1710408592-1.png",
          slug: "cleaning-supplies",
          id: 594
        },
        {
          title: "Parts & Accessories",
          image: "category-1710408224-3.png",
          slug: "parts-accessories",
          id: 585
        },
        {
          title: "Cleaning",
          image: "category-1710407272-9.png",
          slug: "cleaning",
          id: 558
        },
        {
          title: "Material Handling",
          image: "category-1710398030-4.png",
          slug: "material-handling",
          id: 463
        },
        {
          title: "Cleaning Kits",
          image: "category-1710476880-1.jpg",
          slug: "cleaning-kits",
          id: 719
        },
        {
          title: "Industrial",
          image: "category-1710411489-4.png",
          slug: "industrial",
          id: 627
        },
        {
          title: "HVAC",
          image: "category-1730133284-9.jpg",
          slug: "hvac",
          id: 1140
        },
        {
          title: "Msc Industrial",
          image: "category-1710506345-1.jpg",
          slug: "msc-industrial",
          id: 1150
        },
        {
          title: "Tool Kits",
          image: "category-1710477841-5.jpg",
          slug: "tool-kits",
          id: 744
        },
        {
          title: "Cooling Fan Guards",
          image: "category-1710483396-4.jpg",
          slug: "cooling-fan-guards",
          id: 864
        },
        {
          title: "Bathroom Supplies & Equipments",
          image: "category-1710397918-4.png",
          slug: "bathroom-supplies-equipments",
          id: 461
        },
        {
          title: "Janitorial & Facility Maintenance",
          image: "category-1710505679-2.jpg",
          slug: "janitorial-facility-maintenance",
          id: 1130
        }
      ]
    };
  },
  mixins: [global],
  computed: {
    ...mapGetters('common', ['subCategoriesMap', 'categories']),
    isCategoriesPage() {
      // Check if the current route matches exactly "/categories" without query parameters
      console.log(this.$route.path, "dd", this.$route.query)
      return this.$route.path === '/categories/' && (!this.$route.query.page || this.$route.query.page < 2);
    }
  },
  methods: {
    ...mapActions('common', ['setSubCatMap', 'getRequest'])
  },
  async mounted() {
    if (!this.subCategoriesMap) {
      this.setSubCatMap(this.categories);
    }
  }
}
</script>
