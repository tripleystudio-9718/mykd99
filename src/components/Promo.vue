<template> 
    <div class="promo-container">
        <promo_1 />
        <promo_2 />
        <promo_3 />
        <promo_4 />
        <promo_5 />
        <promo_6 />
        <promo_7 />
        <promo_8 />
        <promo_9 />
        <promo_10 />
    </div>
</template>

<script setup>
    import promo_1 from '@/components/promo/promo-1.vue';
    import promo_2 from '@/components/promo/promo-2.vue';
    import promo_3 from '@/components/promo/promo-3.vue';
    import promo_4 from '@/components/promo/promo-4.vue';
    import promo_5 from '@/components/promo/promo-5.vue';
    import promo_6 from '@/components/promo/promo-6.vue';
    import promo_7 from '@/components/promo/promo-7.vue';
    import promo_8 from '@/components/promo/promo-8.vue';
    import promo_9 from '@/components/promo/promo-9.vue';
    import promo_10 from '@/components/promo/promo-10.vue';
</script>

<style scoped>
.promo-container{
    width: 900px;
    margin: 0 auto;
    min-height: 100vh;
    margin-bottom: 30px;
    padding: 5px;
}
</style>