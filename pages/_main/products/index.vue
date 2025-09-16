<template>
  <client-only>
    <listing-layout
      :result-title="slugText"
      :product-params="productParams"
    />
  </client-only>
</template>

<script>
  import ListingLayout from "~/components/ListingLayout"
  import util from '~/mixin/util'
  import global from '~/mixin/global'
  import metaHelper from '~/mixin/metaHelper'


  export default {
    middleware: ['common-middleware'],
    head(){
      return {
        title: 'Collection of Industrial, IT and MRO Products | WULUS ',
      meta: [
        {
          hid: 'title',
          name: 'title',
          content: 'Collection of Industrial, IT and MRO Products | WULUS'
        },
        {
          hid: 'description',
          name: 'description',
          content: 'WULUS offers a vast selection of IT, Industrial, and MRO products. explore and shop now for your business needs.'
        }
      ]
      }
    },
    components: {
      ListingLayout
    },
    mixins: [util, metaHelper, global],
    computed: {
      slugText() {
        return this.slugToText(this.$route?.params?.main)
      },
      productParams(){
        return this.$route.query
      }
    },
    mounted() {
    }
  }
</script>
