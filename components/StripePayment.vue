<template>
  <div>
    <transition name="fade" mode="out-in">
      <pop-over
        v-if="showPopup"
        @close="closePopOver"
        :elem-id="'card-pop-over'"
        class="card-popup popup-top-auto"
        :layer="true"
        :outside-click-on="false"
      >
        <template v-slot:heading>
          <div>
            <h3 class="color-inherit semi-bold">
              {{ siteName }}
            </h3>
            <h6 class="color-inherit opacity-8 mb-5">
              {{ $t('stripePayment.bestDeal') }}
            </h6>
            <h3 class="color-inherit">
              <price-format :price="amount" />
            </h3>
          </div>
        </template>
        <template v-slot:content>
          <form
            action=""
            method="post"
            id="payment-form"
            class="stripe-form"
            :class="{ 'opacity-0': loader }"
          >
            <div class="input-wrap">
              <label>{{ $t('stripePayment.creditDebit') }}</label>
              <div id="card-number" @input="validateForm"></div>
            </div>

            <div class="flex">
              <div class="input-wrap">
                <label>{{ $t('stripePayment.creditExpiry') }}</label>
                <div id="card-expiry" @input="validateForm"></div>
              </div>

              <div class="input-wrap">
                <label>{{ $t('stripePayment.creditCvc') }}</label>
                <div id="card-cvc" @input="validateForm"></div>
              </div>
            </div>
            <!-- Used to display Element errors. -->
            <div id="card-errors" role="alert" />
            <p class="error">{{ errorText }}</p>
          </form>
        </template>
        <template v-slot:pop-footer>
          <ajax-button
            class="primary-btn w-100"
            :type="'button'"
            :fetching-data="submitting"
            @clicked="createStripeToken"
            :loading-text="$t('stripePayment.placing')"
            :text="payBtnText"
            :disabled="!isFormValid"
          />
        </template>
      </pop-over>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import paymentHelper from '~/mixin/paymentHelper';
import util from '~/mixin/util';
import PriceFormat from "./PriceFormat";
import AjaxButton from "./AjaxButton";
import PopOver from "./PopOver";

export default {
  name: 'StripePayment',
  data() {
    return {
      stripe: null,
      cardNumber: null,
      cardExpiry: null,
      cardCvc: null,
      showPopup: true,
      loader: true,
      submitting: false,
      errorText: '',
      cardNumberValid: false,
      cardExpiryValid: false,
      cardCvcValid: false,
    };
  },
  mixins: [util, paymentHelper],
  props: {
    orderId: {
      type: Number,
      default: ''
    },
    stripeKey: {
      type: String,
      default: ''
    },
    currency: {
      type: String,
      default: 'USD'
    },
    amount: {
      type: Number,
      default: 0
    },
    userName: {
      type: String,
      default: ''
    },
    siteName: {
      type: String,
      default: ''
    },
    userEmail: {
      type: String,
      default: ''
    }
  },
  components: {
    PopOver,
    AjaxButton,
    PriceFormat
  },
  computed: {
    payBtnText() {
      return this.$t('stripePayment.pay', { amount: this.formattedPrice });
    },
    formattedPrice() {
      return this.priceFormat(this.currencyPosition, this.currencyIcon, this.amount, this.setting);
    },
    isFormValid() {
      return this.cardNumberValid && this.cardExpiryValid && this.cardCvcValid;
    },
    ...mapGetters('language', ['langCode']),
    ...mapGetters('common', ['currencyIcon', 'currencyPosition', 'setting'])
  },
  methods: {
    closePopOver() {
      this.$emit('closed');
      this.showPopup = false;
      this.$destroy();
      this.$el.parentNode.removeChild(this.$el);
    },
    initPayment() {
      this.stripe = Stripe(this.stripeKey);
      var elements = this.stripe.elements();
      var style = {
        base: {
          iconColor: '#666EE8',
          color: '#31325F',
          lineHeight: '40px',
          '::placeholder': {
            color: '#CFD7E0',
          },
        },
      };
      // Create an instance of the card Element.
      this.cardNumber = elements.create('cardNumber', { style: style, showIcon: true });
      this.cardExpiry = elements.create('cardExpiry', { style: style });
      this.cardCvc = elements.create('cardCvc', { style: style });

      // Add an instance of the card Element into the corresponding <div>.
      this.cardNumber.mount('#card-number');
      this.cardExpiry.mount('#card-expiry');
      this.cardCvc.mount('#card-cvc');

      // Add event listeners to validate the form.
      this.cardNumber.on('change', this.validateForm);
      this.cardExpiry.on('change', this.validateForm);
      this.cardCvc.on('change', this.validateForm);

      this.loader = false;
    },
    validateForm(event) {
      if (event.elementType === 'cardNumber') {
        this.cardNumberValid = event.complete;
      } else if (event.elementType === 'cardExpiry') {
        this.cardExpiryValid = event.complete;
      } else if (event.elementType === 'cardCvc') {
        this.cardCvcValid = event.complete;
      }
    },
    createStripeToken() {
      this.errorText = '';
      this.submitting = true;
      this.stripe
        .createToken(this.cardNumber, { name: this.$auth?.user?.name })
        .then(async result => {
          if (result.error) {
            this.submitting = false;
            this.errorText = result.error.message;
          } else {
            await this.paymentDoneFn(this.orderId, result.token.id, this.orderMethods.STRIPE);
          }
        });
    },
    ...mapActions('user', ['getUserToken']),
    ...mapActions('common', ['setToastMessage', 'setToastError']),
    ...mapActions('order', ['paymentDone']),
  },
  mounted() {
    let recaptchaScript = document.createElement('script');
    recaptchaScript.setAttribute('src', 'https://js.stripe.com/v3/');
    document.head.appendChild(recaptchaScript);

    recaptchaScript.onload = () => {
      this.initPayment();
    };
  }
};
</script>
