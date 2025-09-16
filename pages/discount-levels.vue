<template>
    <div class="container">
      <!-- Show list of discount level settings -->
      <div v-if="!editingItemId && !creatingNew">
        <h1>Discount Level Settings</h1>
        <table class="table">
            <thead>
            <tr>
                <th>Level Name</th>
                <th>Level Value</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
          <tr v-for="setting in discountSettings" :key="setting.id">
           <td>{{ setting.level_name }}</td>
           <td> {{ setting.level_value }}</td>
            <td><button @click="editSetting(setting.id)" class="btn btn-info">Edit</button></td>
          </tr>
        </tbody>
        </table>
        <!-- <button @click="createNew">Create New</button> -->
      </div>
  
      <!-- Show form for creating new setting -->
      <div v-if="creatingNew">
        <h1>Create New Discount Level Setting</h1>
        <form @submit.prevent="saveDiscountLevel">
          <!-- Form fields for creating new setting -->
          <label for="newLevelName">Level Name:</label>
          <input type="text" v-model="newLevelName" id="newLevelName" required>
          <label for="newLevelValue">Level Value:</label>
          <input type="number" v-model="newLevelValue" id="newLevelValue" required>
          <button type="submit" class="btn btn-primary">Save</button>
          <button @click="cancelCreateNew" class="btn btn-danger">Cancel</button>
        </form>
      </div>
  
      <!-- Show form for editing existing setting -->
      <div v-if="editingItemId">
        <h1>Edit Discount Level Setting</h1>
        <form @submit.prevent="updateDiscountLevel">
          <!-- Form fields for editing setting -->
          <label for="editLevelName">Level Name:</label>
          <input type="text" v-model="editLevelName" id="editLevelName" required>
          <label for="editLevelValue">Level Value:</label>
          <input type="number" v-model="editLevelValue" id="editLevelValue" required>
          <button type="submit" class="btn btn-success">Update</button>
          <button @click="cancelEdit" class="btn btn-danger">Cancel</button>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        discountSettings: [], // Array to store existing discount settings
        creatingNew: false, // Flag to indicate if creating new setting
        editingItemId: null, // ID of the setting being edited
        newLevelName: '', // New setting level name
        newLevelValue: 0, // New setting level value
        editLevelName: '', // Edited setting level name
        editLevelValue: 0 // Edited setting level value
      };
    },
    methods: {
      // Method to fetch existing discount level settings
      async fetchDiscountSettings() {
        try {
    const response = await this.$axios.get('https://admin.wulus.com/api/discount');
        // Assuming your API response contains an array of discount settings
        this.discountSettings = response.data;
    } catch (error) {
        console.error('Error fetching discount settings:', error);
        // Handle error, show error message, etc.
    }
      },
      // Method to switch to create new setting view
      createNew() {
        this.creatingNew = true;
      },
      // Method to cancel creating new setting
      cancelCreateNew() {
        this.creatingNew = false;
      },
      // Method to switch to edit setting view
  
      // Method to cancel editing setting
      cancelEdit() {
        this.editingItemId = null;
      },
      // Method to save new discount level setting

      async saveDiscountLevel() {
      try {
        // Send a POST request to create a new discount level setting
        const response = await this.$axios.post("https://admin.wulus.com/api/discount/create", {
          level_name: this.newLevelName,
          level_value: this.newLevelValue
        });
        // Optionally, you can handle the response (e.g., show a success message)
        console.log("New discount level setting created:", response.data);
        // Reset the form fields after successful creation
        this.newLevelName = '';
        this.newLevelValue = 0;
      } catch (error) {
        console.error("Error creating discount level setting:", error);
        // Optionally, you can handle errors (e.g., show an error message)
      }
    },
   
      // Method to switch to edit setting view
      async editSetting(id) {
      try {
        const response = await this.$axios.get(`https://admin.wulus.com/api/discount/find/${id}`);
        const { level_name, level_value } = response.data;
        console.log(response.data);
        this.editLevelName = level_name;
        this.editLevelValue = level_value;
        this.editingItemId = id;
      } catch (error) {
        console.error("Error fetching discount level setting for editing:", error);
      }
    },

    // Method to update existing discount level setting
    async updateDiscountLevel() {
      const id = this.editingItemId;
      const { editLevelName, editLevelValue } = this;
      try {
        await this.$axios.post(`https://admin.wulus.com/api/discount/update/${id}`, {
          level_name: editLevelName,
          level_value: editLevelValue
        });
        // After successful update, reset variables and reload discount settings
        this.editingItemId = null;
        this.editLevelName = '';
        this.editLevelValue = '';
        this.fetchDiscountSettings();
      } catch (error) {
        console.error("Error updating discount level setting:", error);
      }
    }
    },
    mounted() {
      // Fetch existing discount level settings when the component is mounted
      this.fetchDiscountSettings();
    }
  };
  </script>
  <style>
  /* Add your custom styles here */
  </style>
  
