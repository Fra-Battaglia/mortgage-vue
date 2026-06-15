<script lang="ts">
import { defineComponent } from 'vue';
import AppMain from './components/AppMain.vue';

export default defineComponent({
	name:'App',
	components: {
		AppMain
	}
});

</script>

<template>
	<AppMain />
</template>
