<template>
    <button @click="goToTop" v-show="showButton" id="goToTopBtn">
     <div class="scroll_top"> <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-arrow-up" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5"/>
</svg></div>
    </button>
  </template>
  
  <script>
  export default {
    data() {
      return {
        showButton: false,
      };
    },
    mounted() {
      window.addEventListener('scroll', this.handleScroll);
    },
    beforeDestroy() {
      window.removeEventListener('scroll', this.handleScroll);
    },
    methods: {
      handleScroll() {
        this.showButton = window.scrollY > 300; // Adjust this value as needed
      },
      goToTop() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      },
    },
  };
  </script>
  
  <style scoped>
  #goToTopBtn {
    position: fixed;
    bottom: 90px;
    right: 35px;
    z-index: 1000;
   /* Adjust height to make it round */
    padding: 0;
    cursor: pointer;    border-radius: 50%;
    height: fit-content;

    /* display: none; */
  }
  button#goToTopBtn .scroll_top{ display: flex; align-items: center; justify-content: center; background-color: #eba33b !important;   color: white;
    border: none;
    border-radius: 50%; /* Make button round */
    width: 40px; /* Adjust width to make it round */
    height: 40px;}
  </style>
  