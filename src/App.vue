<template>
	<div class="app-container">
    	<div class="main-content">
    		<router-view></router-view>
    	</div>
    	<bottom-nav></bottom-nav>
    </div>
</template>

<script>
import BottomNav from './components/bottom-nav'

export default {
	components: {
		BottomNav
	}
}

</script>

<style>
.app-container {
	position: relative;
	min-height: 100%;
}

.main-content {
	padding-bottom: 50px;
}
</style>
