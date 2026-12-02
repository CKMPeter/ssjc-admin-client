
<template>
    <div class="min-h-screen bg-[#F5F5F5] text-[#222222] flex">

        <!-- Sidebar -->
        <aside class="w-64 bg-[#111111] text-white min-h-screen flex flex-col shrink-0">

            <!-- Logo -->
            <div class="h-20 flex items-center px-7 border-b border-white/10">
                <h1 class="text-2xl font-bold tracking-[0.2em]">HẢI</h1>
                <span class="text-xs text-gray-400 ml-3">ADMIN</span>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 p-5 space-y-2">

                <button
                    @click="currentPage = 'dashboard'"
                    :class="currentPage === 'dashboard'
                        ? 'bg-white/10 text-white'
                        : 'text-gray-400 hover:bg-white/10 hover:text-white'"
                    class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition"
                >
                    <LayoutDashboard :size="19" />
                    Dashboard
                </button>

                <button
                    @click="currentPage = 'products'"
                    :class="currentPage === 'products'
                        ? 'bg-white/10 text-white'
                        : 'text-gray-400 hover:bg-white/10 hover:text-white'"
                    class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition"
                >
                    <Package :size="19" />
                    Products
                </button>

                <button
                    @click="openAddProduct"
                    :class="currentPage === 'add-product'
                        ? 'bg-white/10 text-white'
                        : 'text-gray-400 hover:bg-white/10 hover:text-white'"
                    class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition"
                >
                    <PlusCircle :size="19" />
                    Add Product
                </button>

            </nav>

            <!-- Footer -->
            <div class="p-5 border-t border-white/10">
                <p class="text-xs text-gray-500">HẢI by Dojo House</p>
                <p class="text-xs text-gray-600 mt-1">Admin Dashboard</p>
            </div>

        </aside>

        <!-- Main Content -->
        <main class="flex-1 min-w-0">

            <!-- Header -->
            <header class="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

                <div>
                    <h2 class="text-lg font-semibold">{{ pageTitle }}</h2>
                    <p class="text-xs text-gray-400">
                        Manage your Hải products
                    </p>
                </div>

                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-sm">
                        H
                    </div>
                    <span class="text-sm font-medium">Administrator</span>
                </div>

            </header>

            <!-- Dashboard -->
            <div v-if="currentPage === 'dashboard'" class="p-8">

                <div class="mb-8">
                    <h1 class="text-3xl font-semibold">Welcome back.</h1>
                    <p class="text-gray-500 mt-2">
                        Here's an overview of your product management.
                    </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                    <div class="bg-white rounded-xl p-6 border border-gray-200">
                        <div class="flex justify-between items-center">
                            <p class="text-sm text-gray-500">Total Products</p>
                            <Package :size="20" class="text-gray-400"/>
                        </div>
                        <h2 class="text-3xl font-semibold mt-4">--</h2>
                    </div>

                    <div class="bg-white rounded-xl p-6 border border-gray-200">
                        <div class="flex justify-between items-center">
                            <p class="text-sm text-gray-500">Adult Products</p>
                            <Users :size="20" class="text-gray-400"/>
                        </div>
                        <h2 class="text-3xl font-semibold mt-4">--</h2>
                    </div>

                    <div class="bg-white rounded-xl p-6 border border-gray-200">
                        <div class="flex justify-between items-center">
                            <p class="text-sm text-gray-500">Kids Products</p>
                            <Baby :size="20" class="text-gray-400"/>
                        </div>
                        <h2 class="text-3xl font-semibold mt-4">--</h2>
                    </div>

                </div>

                <div class="mt-8 bg-white rounded-xl border border-gray-200 p-8">
                    <h2 class="text-xl font-semibold">Product Management</h2>

                    <p class="text-sm text-gray-500 mt-2">
                        Manage your product collection.
                    </p>

                    <div class="mt-6 border-2 border-dashed border-gray-200 rounded-xl p-12 flex flex-col items-center justify-center text-center">

                        <PackageOpen :size="36" class="text-gray-300"/>

                        <p class="font-medium mt-4">
                            Ready to manage your products?
                        </p>

                        <p class="text-sm text-gray-400 mt-2">
                            Add a new product or manage your existing collection.
                        </p>

                        <button
                            @click="currentPage = 'products'"
                            class="mt-5 rounded-lg bg-black px-5 py-3 text-sm text-white hover:bg-gray-700 transition"
                        >
                            View Products
                        </button>

                    </div>
                </div>

            </div>

            <!-- Products -->
            <Products
                v-else-if="currentPage === 'products'"
                @add-product="openAddProduct"
                @edit-product="openEditProduct"
            />

            <!-- Add / Edit Product -->
            <AddProduct
                v-else-if="currentPage === 'add-product'"
                :initial-product="selectedProduct"
                @cancel="finishEditing"
                @saved="finishEditing"
            />

        </main>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'

import {
    LayoutDashboard,
    Package,
    PlusCircle,
    Users,
    Baby,
    PackageOpen
} from 'lucide-vue-next'

import Products from './views/Products.vue'
import AddProduct from './views/AddProduct.vue'

const currentPage = ref('dashboard')
const selectedProduct = ref(null)

const pageTitle = computed(() => {
    const titles = {
        dashboard: 'Dashboard',
        products: 'Products',
        'add-product': selectedProduct.value
            ? 'Edit Product'
            : 'Add Product'
    }

    return titles[currentPage.value]
})

function openAddProduct() {
    selectedProduct.value = null
    currentPage.value = 'add-product'
}

function openEditProduct(product) {
    selectedProduct.value = JSON.parse(JSON.stringify(product))
    currentPage.value = 'add-product'
}

function finishEditing() {
    selectedProduct.value = null
    currentPage.value = 'products'
}
</script>
