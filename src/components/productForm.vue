<script setup>
import{ref,defineEmits,defineProps,watchEffect, computed} from 'vue';
const title = ref('');
const description = ref('');
const image = ref('');
const price = ref('');
const id = ref();
const props = defineProps({
	product:{
		type:Object,
	}
})
watchEffect(()=>{
	title.value = props.product?.title;
	description.value = props.product?.description;
	image.value = props.product?.image;
	price.value = props.product?.price;
	id.value = props.product?.id;
})
const emit =defineEmits(['create-product','update-product']);
const isUpdate = computed(()=>!!props.product)


function saveProduct(){
	const formData={
		title:title.value,
		description:description.value,
		image:image.value,
		price:price.value
	}
	if(isUpdate.value){
		emit('update-product',formData);
		showForm.value = false;
	}else{
		emit('create-product', formData);
	showForm.value = false;
	title.value = '';
	description.value = '';
	image.value = '';
	price.value = '';
	}
	
}
const showForm = ref(false);
</script>

<template>
    <div  class="add-product">
        <button @click="showForm = !showForm"> {{isUpdate ? 'update product' : 'create product'}} </button>
        <div v-if="showForm" class="product-form">
            <form @submit.prevent="saveProduct">
                <label for="title">Title:</label>
                <input type="text" id="title" v-model="title" />

                <label for="description">Description:</label>
                <textarea id="description" v-model="description"></textarea>

                <label for="image">Image URL:</label>
                <input type="text" id="image" v-model="image" />

                <label for="price">Price:</label>
                <input type="number" id="price" v-model="price" />

                <button type="submit">save</button>
                <button type="button" @click="showForm = false">cancel</button>
            </form>
        </div>
    </div>
</template>

<style scoped>
.add-product {
	text-align: center;
	margin-top: 20px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
	margin-bottom: 20px;
}

.add-product button {
	padding: 10px 20px;
	margin-top: 10px;
	background-color: #28a745;
	color: #fff;
	border: none;
	border-radius: 5px;
	cursor: pointer;
	transition: background-color 0.3s, transform 0.2s;
}

.add-product button:hover {
	background-color: #218838;
	transform: translateY(-2px);
}

.add-product button:focus {
	outline: none;
}

.add-product button:active {
	transform: translateY(1px);
	background-color: #1e7e34;
}

.product-form {
	margin-top: 20px;
	background-color: #f9f9f9;
	border-radius: 8px;
	padding: 20px;
	box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
	max-width: 400px;
	margin: 0 auto;
	text-align: left;
}

.product-form label {
	display: block;
	margin-bottom: 5px;
}

.product-form input[type='text'],
.product-form input[type='number'],
.product-form textarea {
	width: calc(100% - 20px);
	padding: 8px;
	margin-bottom: 10px;
	border: 1px solid #ccc;
	border-radius: 5px;
}

.product-form button {
	padding: 10px 20px;
	margin-top: 10px;
	background-color: #007bff;
	color: #fff;
	border: none;
	border-radius: 5px;
	cursor: pointer;
	transition: background-color 0.3s;
}

.product-form button:hover {
	background-color: #0056b3;
}

.product-form button[type='submit'] {
	background-color: #28a745;
}

.product-form button[type='submit']:hover {
	background-color: #218838;
}

.product-form button[type='button'] {
	background-color: #dc3545;
    margin-left: 10px;
}

.product-form button[type='button']:hover {
	background-color: #c82333;
}
</style>