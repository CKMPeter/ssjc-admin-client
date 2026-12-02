
<template>
    <div class="min-h-screen bg-[#F5F5F5] p-6 lg:p-8">

        <!-- Header -->
        <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 class="text-3xl font-semibold">Products</h1>
                <p class="mt-2 text-gray-500">
                    Manage your Hải product collection.
                </p>
            </div>

            <button
                @click="emit('add-product')"
                class="rounded-lg bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-700"
            >
                + Add Product
            </button>
        </div>

        <!-- Search and Filter -->
        <div class="mb-6 flex flex-col gap-3 sm:flex-row">
            <input
                v-model="searchQuery"
                type="text"
                placeholder="Search products..."
                class="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-black"
            />

            <select
                v-model="categoryFilter"
                class="rounded-lg border border-gray-200 bg-white px-4 py-3"
            >
                <option value="all">All Categories</option>
                <option value="adults">Adults</option>
                <option value="kids">Kids</option>
            </select>
        </div>

        <!-- Loading -->
        <div
            v-if="loading"
            class="rounded-xl border border-gray-200 bg-white p-12 text-center text-gray-500"
        >
            Loading products...
        </div>

        <!-- Error -->
        <div
            v-else-if="error"
            class="rounded-xl border border-red-200 bg-white p-8 text-center"
        >
            <p class="font-medium text-red-600">{{ error }}</p>

            <button
                @click="fetchProducts"
                class="mt-4 rounded-lg bg-black px-5 py-2 text-sm text-white"
            >
                Try Again
            </button>
        </div>

        <!-- Empty State -->
        <div
            v-else-if="filteredProducts.length === 0"
            class="rounded-xl border border-gray-200 bg-white p-12 text-center"
        >
            <p class="font-medium">No products found.</p>
            <p class="mt-2 text-sm text-gray-400">
                Try another search or add a new product.
            </p>
        </div>

        <!-- Product Table -->
        <div
            v-else
            class="overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
            <div class="overflow-x-auto">
                <table class="w-full min-w-[700px] text-left">

                    <thead class="border-b border-gray-200 bg-gray-50">
                        <tr class="text-xs uppercase tracking-wider text-gray-500">
                            <th class="px-6 py-4">Product</th>
                            <th class="px-6 py-4">Category</th>
                            <th class="px-6 py-4">Price</th>
                            <th class="px-6 py-4">ID</th>
                            <th class="px-6 py-4">Action</th>
                        </tr>
                    </thead>

                    <tbody class="divide-y divide-gray-100">
                        <tr
                            v-for="product in filteredProducts"
                            :key="product.id"
                            @click="emit('edit-product', product)"
                            class="cursor-pointer transition hover:bg-gray-100"
                            title="Click to edit product"
                        >
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-4">
                                    <img
                                        :src="product.thumbnail"
                                        :alt="product.title"
                                        class="h-14 w-14 rounded-lg border border-gray-200 object-cover"
                                    />

                                    <span class="font-medium">
                                        {{ product.title }}
                                    </span>
                                </div>
                            </td>

                            <td class="px-6 py-4">
                                <span
                                    class="rounded-full px-3 py-1 text-xs font-medium"
                                    :class="product.category
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'bg-purple-50 text-purple-700'"
                                >
                                    {{ product.category ? 'Adults' : 'Kids' }}
                                </span>
                            </td>

                            <td class="px-6 py-4 text-sm">
                                {{ formatPrice(product.price) }}
                            </td>

                            <td class="px-6 py-4 text-sm text-gray-500">
                                {{ product.id }}
                            </td>

                            <td class="px-6 py-4 text-sm text-gray-400">
                                Edit →
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
                Showing {{ filteredProducts.length }} of {{ products.length }} products
            </div>
        </div>

    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'

const emit = defineEmits(['add-product', 'edit-product'])

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

const products = ref([])
const loading = ref(true)
const error = ref('')

const searchQuery = ref('')
const categoryFilter = ref('all')

const filteredProducts = computed(() => {
    return products.value.filter(product => {
        const matchesSearch = product.title
            ?.toLowerCase()
            .includes(searchQuery.value.toLowerCase())

        const matchesCategory =
            categoryFilter.value === 'all' ||
            (categoryFilter.value === 'adults' && product.category === true) ||
            (categoryFilter.value === 'kids' && product.category === false)

        return matchesSearch && matchesCategory
    })
})

function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price || 0)
}


async function fetchProducts() {
    loading.value = true
    error.value = ''

    try {
        const response = await fetch(`${API_BASE_URL}/products`)

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`)
        }

        products.value = await response.json()
    } catch (err) {
        console.error('Failed to fetch products:', err)
        error.value = 'Unable to load products. Please check your backend server.'
    } finally {
        loading.value = false
    }
}

onMounted(fetchProducts)
</script>
