<!-- <script setup>
import HelloWorld from './components/HelloWorld.vue'
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style> -->

<script setup>
import { ref, reactive} from 'vue'
const title = ref("Title Text")
let price = ref(1000)
function increment() {
  price.value += 10
}
function incrementAge() {
  instructor.age += 1
}
const info = ref({
  students: 2000,
  rating: 4.0
})
const instructor = reactive({
  name: "Nanaka",
  age: 23
})
</script>
<template>
  <h1>Title: {{ title }}</h1>
  <h2>Price: ${{ price - 1 }}</h2>
  <button @click="increment">PUSH THIS!</button>
  <h2>Students: {{ info.students }}</h2>
  <h2>Instructor Age: {{ instructor.age }}</h2>
  <button @click="incrementAge">Pass One Year</button>

</template>
<style></style>
