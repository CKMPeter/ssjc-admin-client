
<template>
    <div class="min-h-screen bg-gray-50 p-6 lg:p-10">
        <div class="mx-auto max-w-5xl">

            <!-- Header -->
            <div class="mb-8">
                <p class="text-sm text-gray-500">
                    Product Management / {{ isEditing ? 'Edit Product' : 'Add Product' }}
                </p>

                <h1 class="mt-2 text-3xl font-bold text-gray-900">
                    {{ isEditing ? 'Edit Product' : 'Add New Product' }}
                </h1>

                <p class="mt-2 text-gray-500">
                    {{ isEditing
                        ? 'Update the information of this product.'
                        : 'Enter the product information below.' }}
                </p>
            </div>

            <form @submit.prevent="saveProduct" class="space-y-8">

                <!-- Basic Information -->
                <section class="rounded-xl border border-gray-200 bg-white p-6">
                    <h2 class="mb-5 text-lg font-semibold">Basic Information</h2>

                    <div class="grid gap-5 sm:grid-cols-2">
                        <div class="sm:col-span-2">
                            <label class="mb-2 block text-sm font-medium">
                                Product Name
                            </label>
                            <input
                                v-model.trim="product.title"
                                required
                                placeholder="e.g. WINDBREAKER"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
                            />
                        </div>

                        <div>
                            <label class="mb-2 block text-sm font-medium">
                                Category
                            </label>
                            <select
                                v-model="product.category"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3"
                            >
                                <option :value="true">Adults</option>
                                <option :value="false">Kids</option>
                            </select>
                        </div>

                        <div>
                            <label class="mb-2 block text-sm font-medium">
                                Price (VND)
                            </label>
                            <input
                                v-model.number="product.price"
                                type="number"
                                min="0"
                                required
                                placeholder="e.g. 350000"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3"
                            />
                        </div>

                        <div class="sm:col-span-2">
                            <label class="mb-2 block text-sm font-medium">
                                Description
                            </label>
                            <textarea
                                v-model.trim="product.description"
                                rows="3"
                                placeholder="Product description..."
                                class="w-full rounded-lg border border-gray-300 px-4 py-3"
                            ></textarea>
                        </div>
                    </div>
                </section>

                <!-- Product Images -->
                <section class="rounded-xl border border-gray-200 bg-white p-6">
                    <h2 class="mb-2 text-lg font-semibold">Product Images</h2>

                    <p class="mb-6 text-sm text-gray-500">
                        Select images directly from your computer.
                        Supported formats: JPG, PNG, WEBP.
                    </p>

                    <!-- Thumbnail -->
                    <div class="mb-8">
                        <label class="mb-3 block text-sm font-medium">
                            Product Thumbnail
                        </label>

                        <div class="flex flex-col gap-4 sm:flex-row sm:items-start">

                            <div class="flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50 sm:w-64">
                                <img
                                    v-if="thumbnailPreview"
                                    :src="thumbnailPreview"
                                    :alt="product.title || 'Product thumbnail'"
                                    class="h-full w-full object-contain"
                                />

                                <div
                                    v-else
                                    class="flex flex-col items-center gap-2 text-gray-400"
                                >
                                    <icon-placeholder />
                                    <span class="text-sm">No thumbnail selected</span>
                                </div>
                            </div>

                            <div class="flex flex-col items-start gap-3">
                                <label
                                    class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                                >
                                    <span>Select Thumbnail</span>
                                    <input
                                        ref="thumbnailInput"
                                        type="file"
                                        accept="image/*"
                                        class="hidden"
                                        @change="selectThumbnail"
                                    />
                                </label>

                                <p class="text-xs text-gray-500">
                                    Choose one image for the product card.
                                </p>

                                <p
                                    v-if="thumbnailFile"
                                    class="max-w-xs break-all text-sm text-green-700"
                                >
                                    {{ thumbnailFile.name }}
                                </p>

                                <button
                                    v-if="thumbnailFile"
                                    type="button"
                                    @click="removeThumbnail"
                                    class="text-sm text-red-500 hover:text-red-700"
                                >
                                    Remove selected image
                                </button>
                            </div>
                        </div>
                    </div>

                    <div class="border-t border-gray-200 pt-6">
                        <h3 class="mb-2 text-sm font-semibold">
                            Product Detail Images
                        </h3>

                        <p class="mb-5 text-xs text-gray-500">
                            Select exactly four images for the product detail page.
                        </p>

                        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div
                                v-for="(_, index) in product.images"
                                :key="index"
                                class="min-w-0"
                            >
                                <p class="mb-2 text-sm font-medium">
                                    Image {{ index + 1 }}
                                </p>

                                <div class="flex h-48 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    <img
                                        v-if="imagePreviews[index]"
                                        :src="imagePreviews[index]"
                                        :alt="`${product.title || 'Product'} image ${index + 1}`"
                                        class="h-full w-full object-contain"
                                    />

                                    <div
                                        v-else
                                        class="flex flex-col items-center gap-2 text-gray-400"
                                    >
                                        <span class="text-sm">No image selected</span>
                                    </div>
                                </div>

                                <div class="mt-3 flex flex-wrap items-center gap-2">
                                    <label
                                        class="inline-flex cursor-pointer items-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
                                    >
                                        Choose Image
                                        <input
                                            type="file"
                                            accept="image/*"
                                            class="hidden"
                                            @change="event => selectProductImage(event, index)"
                                        />
                                    </label>

                                    <button
                                        v-if="imageFiles[index]"
                                        type="button"
                                        @click="removeProductImage(index)"
                                        class="text-sm text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>

                                <p
                                    v-if="imageFiles[index]"
                                    class="mt-2 break-all text-xs text-green-700"
                                >
                                    {{ imageFiles[index].name }}
                                </p>
                            </div>
                        </div>
                    </div>

                    <p
                        v-if="imageError"
                        class="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
                    >
                        {{ imageError }}
                    </p>
                </section>

                <!-- Sizes -->
                <section class="rounded-xl border border-gray-200 bg-white p-6">
                    <div class="mb-5 flex items-center justify-between gap-4">
                        <div>
                            <h2 class="text-lg font-semibold">Size Information</h2>
                            <p class="mt-1 text-sm text-gray-500">
                                Add available sizes and measurements.
                            </p>
                        </div>

                        <button
                            type="button"
                            @click="addSize"
                            class="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
                        >
                            + Add Size
                        </button>
                    </div>

                    <div
                        v-for="(size, index) in product.size"
                        :key="index"
                        class="mb-4 rounded-lg border border-gray-200 p-4"
                    >
                        <div class="mb-4 flex items-center justify-between">
                            <h3 class="font-medium">Size {{ index + 1 }}</h3>

                            <button
                                type="button"
                                @click="removeSize(index)"
                                class="text-sm text-red-500 hover:text-red-700"
                            >
                                Remove
                            </button>
                        </div>

                        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <div>
                                <label class="mb-2 block text-sm">Name</label>
                                <input
                                    v-model.trim="size.name"
                                    placeholder="S"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                            </div>

                            <div>
                                <label class="mb-2 block text-sm">Length</label>
                                <input
                                    v-model.number="size.length"
                                    type="number"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                            </div>

                            <div>
                                <label class="mb-2 block text-sm">Sleeve Length</label>
                                <input
                                    v-model.number="size.sleeveLength"
                                    type="number"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                            </div>

                            <div>
                                <label class="mb-2 block text-sm">Width</label>
                                <input
                                    v-model.number="size.width"
                                    type="number"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2"
                                />
                            </div>
                        </div>
                    </div>

                    <p v-if="product.size.length === 0" class="text-sm text-gray-400">
                        No sizes added yet.
                    </p>
                </section>

                <!-- Care Instructions -->
                <section class="rounded-xl border border-gray-200 bg-white p-6">
                    <h2 class="mb-2 text-lg font-semibold">Care Instructions</h2>

                    <p class="mb-5 text-sm text-gray-500">
                        Select the care instructions applicable to this product.
                    </p>

                    <div class="space-y-3">
                        <label
                            v-for="instruction in instructions"
                            :key="instruction.id"
                            class="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                        >
                            <input
                                v-model="product.instruction"
                                type="checkbox"
                                :value="instruction.id"
                                class="h-4 w-4"
                            />

                            <span class="text-sm">
                                {{ instruction.label }}
                            </span>

                            <span class="ml-auto text-xs text-gray-400">
                                ID: {{ instruction.id }}
                            </span>
                        </label>
                    </div>
                </section>

                <!-- Error Message -->
                <div
                    v-if="errorMessage"
                    class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                >
                    {{ errorMessage }}
                </div>

                <!-- Actions -->
                <div class="flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        @click="emit('cancel')"
                        class="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        v-if="!isEditing"
                        type="button"
                        @click="resetForm"
                        class="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium hover:bg-gray-100"
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        :disabled="saving"
                        class="rounded-lg bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {{
                            saving
                                ? 'Saving...'
                                : isEditing
                                    ? 'Update Product'
                                    : 'Save Product'
                        }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { computed, reactive, ref, watch, onBeforeUnmount } from 'vue'

const props = defineProps({
    initialProduct: {
        type: Object,
        default: null
    }
})

const emit = defineEmits(['cancel', 'saved'])

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

const isEditing = computed(() => props.initialProduct !== null)

const saving = ref(false)
const errorMessage = ref('')
const imageError = ref('')

const thumbnailInput = ref(null)

const thumbnailFile = ref(null)
const thumbnailPreview = ref('')

const imageFiles = ref([null, null, null, null])
const imagePreviews = ref(['', '', '', ''])

// Keep old URLs when editing existing products.
const originalThumbnail = ref('')
const originalImages = ref(['', '', '', ''])

const instructions = [
    { id: 1, label: 'Machine wash cold at 30°C' },
    { id: 2, label: 'Do not bleach' },
    { id: 3, label: 'Tumble dry low' },
    { id: 4, label: 'Iron low' },
    { id: 5, label: 'Do not dry clean' }
]

const createEmptyProduct = () => ({
    id: null,
    title: '',
    category: true,
    description: '',
    thumbnail: '',
    images: ['', '', '', ''],
    price: 0,
    instruction: [],
    size: [
        {
            name: '',
            length: 0,
            sleeveLength: 0,
            width: 0
        }
    ]
})

const product = reactive(createEmptyProduct())

function revokePreview(url) {
    if (url && url.startsWith('blob:')) {
        URL.revokeObjectURL(url)
    }
}

function clearImagePreviews() {
    revokePreview(thumbnailPreview.value)

    imagePreviews.value.forEach(url => {
        revokePreview(url)
    })

    thumbnailPreview.value = ''
    imagePreviews.value = ['', '', '', '']

    thumbnailFile.value = null
    imageFiles.value = [null, null, null, null]
}

function isValidImage(file) {
    if (!file) return false

    if (!file.type.startsWith('image/')) {
        imageError.value = 'Please select a valid image file.'
        return false
    }

    const maxSize = 10 * 1024 * 1024

    if (file.size > maxSize) {
        imageError.value = 'Image size must not exceed 10 MB.'
        return false
    }

    imageError.value = ''
    return true
}

// Select thumbnail.
function selectThumbnail(event) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!isValidImage(file)) {
        event.target.value = ''
        return
    }

    revokePreview(thumbnailPreview.value)

    thumbnailFile.value = file
    thumbnailPreview.value = URL.createObjectURL(file)
}

// Select one of the four product images.
function selectProductImage(event, index) {
    const file = event.target.files?.[0]

    if (!file) return

    if (!isValidImage(file)) {
        event.target.value = ''
        return
    }

    revokePreview(imagePreviews.value[index])

    imageFiles.value[index] = file
    imagePreviews.value[index] = URL.createObjectURL(file)
}

function removeThumbnail() {
    revokePreview(thumbnailPreview.value)

    thumbnailFile.value = null
    thumbnailPreview.value = ''

    if (thumbnailInput.value) {
        thumbnailInput.value.value = ''
    }

    imageError.value = ''
}

function removeProductImage(index) {
    revokePreview(imagePreviews.value[index])

    imageFiles.value[index] = null
    imagePreviews.value[index] = ''

    imageError.value = ''
}

// Load selected product for editing.
watch(
    () => props.initialProduct,
    (newProduct) => {
        clearImagePreviews()

        const data = newProduct
            ? JSON.parse(JSON.stringify(newProduct))
            : createEmptyProduct()

        Object.assign(product, {
            ...createEmptyProduct(),
            ...data,

            images: Array.isArray(data.images)
                ? [
                    ...data.images.slice(0, 4),
                    ...Array(Math.max(0, 4 - data.images.length)).fill('')
                ]
                : ['', '', '', ''],

            instruction: Array.isArray(data.instruction)
                ? [...data.instruction]
                : [],

            size: Array.isArray(data.size)
                ? data.size.map(size => ({
                    name: size.name ?? '',
                    length: size.length ?? 0,
                    sleeveLength: size.sleeveLength ?? 0,
                    width: size.width ?? 0
                }))
                : []
        })

        originalThumbnail.value = data.thumbnail || ''
        originalImages.value = [...product.images]

        // Show existing image URLs while editing.
        thumbnailPreview.value = originalThumbnail.value
        imagePreviews.value = [...originalImages.value]

        imageError.value = ''
        errorMessage.value = ''
    },
    {
        immediate: true,
        deep: true
    }
)

function addSize() {
    product.size.push({
        name: '',
        length: 0,
        sleeveLength: 0,
        width: 0
    })
}

function removeSize(index) {
    product.size.splice(index, 1)
}

function resetForm() {
    clearImagePreviews()

    Object.assign(product, createEmptyProduct())

    originalThumbnail.value = ''
    originalImages.value = ['', '', '', '']

    errorMessage.value = ''
    imageError.value = ''
}

// Frontend-only stage: selected files are not uploaded yet.
async function saveProduct() {
    errorMessage.value = ''

    const hasNewImages =
        thumbnailFile.value ||
        imageFiles.value.some(file => file !== null)

    if (hasNewImages) {
        errorMessage.value =
            'Image upload is not connected to the backend yet. Your selected images are previewed, but cannot be saved permanently until we add the upload endpoint.'

        return
    }

    // Existing URL-based products can still be saved without changing their images.
    if (
        !product.thumbnail ||
        product.images.length !== 4 ||
        product.images.some(image => !image)
    ) {
        errorMessage.value =
            'This product needs a thumbnail and four product images.'

        return
    }

    saving.value = true

    try {
        const payload = {
            ...JSON.parse(JSON.stringify(product)),
            thumbnail: originalThumbnail.value || product.thumbnail,
            images: [...originalImages.value],
            instruction: [...product.instruction],
            size: product.size.map(size => ({
                name: size.name,
                length: Number(size.length) || 0,
                sleeveLength: Number(size.sleeveLength) || 0,
                width: Number(size.width) || 0
            })),
            price: Number(product.price) || 0
        }

        const url = isEditing.value
            ? `${API_BASE_URL}/products/${product.id}`
            : `${API_BASE_URL}/products`

        const response = await fetch(url, {
            method: isEditing.value ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })

        const result = await response.json().catch(() => ({}))

        if (!response.ok) {
            throw new Error(
                result.message || `Server error: ${response.status}`
            )
        }

        alert(
            isEditing.value
                ? 'Product updated successfully!'
                : 'Product added successfully!'
        )

        emit('saved', result)

    } catch (error) {
        console.error('Unable to save product:', error)

        errorMessage.value =
            error.message || 'Unable to save product. Please check your backend.'

    } finally {
        saving.value = false
    }
}

onBeforeUnmount(() => {
    clearImagePreviews()
})
</script>
