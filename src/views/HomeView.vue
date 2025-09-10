<script setup>
import productCard from '@/components/productCard.vue';
import paginationCard from '@/components/paginationCard.vue';
import loading from '@/components/loading.vue';
import productForm from '@/components/productForm.vue';
import {ref, watchEffect} from 'vue';
import axios from 'axios';
const products = ref([]);
const page = ref(1);
const perpage = ref(8);
const isLoading = ref(true);
function getUrl(){
	return `http://localhost:3000/products?_page=${page.value}&_per_page=${perpage.value}`;
}

 watchEffect(async()=>{
	try {
	isLoading.value=true;
	const response = await axios.get(getUrl());
	products.value = response.data;
	} catch (error) {
		console.log(error);
	} finally {
		isLoading.value = false;
	}
 });

// onMounted(async()=>{
// 	try {
// 		products.value = await axios.get(getUrl()).then(res => res.data);
// 	} catch (error) {
// 		console.log(error);
// 	} finally{
// 		isLoading.value = false;
// 	}
	
// });


// watch(page,async()=>{
// 	try {
// 		isLoading.value = true;
// 		products.value = await axios.get(getUrl()).then(res => res.data);
// 	} catch (error) {
// 		console.log(error);
// 	} finally{
// 		isLoading.value = false;
// 	}
	
// });

function changePage(newPage){
	if(newPage < 1) return;
	if(newPage > products.value.pages) return;
	page.value = newPage;
}
async function createProduct(product) {
	try {
		await axios.post('http://localhost:3000/products', product);
		getUrl();
	} catch (error) {
		console.log(error);
	}
}

</script>

<template>
	<div v-if="isLoading">
		<loading/>
	</div>
  <main v-else>
	<product-form @create-product="createProduct" />
    <div class="product-grid">
			<productCard v-for="(product) in products.data" :key="product.id" :product="product"/>
		</div>
		<div class="pagination">
			<paginationCard :page="page" :totalPage="products.pages" @change-page="changePage"/>
		</div>
  </main>
</template>

<style scoped>
.product-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
	gap: 20px;
	width: 80%;
	margin: 0 auto;
}
.pagination {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-top: 20px;
}

</style>
