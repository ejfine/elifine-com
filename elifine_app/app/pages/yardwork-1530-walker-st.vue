<template>
  <div class="flex flex-col items-center justify-center min-h-screen p-4">
    <!-- Header with enhanced typography and spacing -->
    <h1 class="text-4xl font-bold mb-6">Yardwork for 1530 Walker St</h1>

    <!-- Main content wrapped in a paragraph for better semantics and centered text -->
    <p class="text-center text-lg max-w-2xl">
      <br />The yard is entirely shaded and doesn't grow quickly, so it doesn't lend itself well to a regular schedule.
      Over the past few years, there's typically 4-5 times during the spring/summer/fall where the grass needs to be
      cut, and 3-4 times during the fall/winter where the leaves need to be cleaned up. It's usually taken teams in the
      past 30-45 minutes to get everything done.<br /><br />We're looking for a maintenance team who is comfortable with
      us requesting a visit 3-4 weeks ahead of time and being able to fit us somewhere on their schedule when they're in
      the area anyway. For example: "We'd like the leaves cleaned up the week before Halloween, are you available
      anytime October 27-31?"
    </p>
    <br />

    There are five different 'sections' of our yard that need various maintenance throughout the year:<br />
    <ul class="list-disc pl-5">
      <li>Front yard: mow, weed whack around the fence (summer). leaf cleanup (fall)</li>
      <li>Side yard: mow, weed whack around the fence (summer). leaf cleanup (fall)</li>
      <li>Upper backyard: mow (summer). leaf cleanup (fall)</li>
      <li>Driveway Hedges: weed whack underneath, trim hedges (1-2 times per season)</li>
      <li>Playground: Blow off the playground surface, mow the grass around it (summer). leaf cleanup (fall)</li>
    </ul>
    <br />

    <h2 class="text-2xl font-bold mb-6">Property Overview</h2>
    <UModal fullscreen title="Property Overview">
      <img
        :src="propertyOverview"
        width="50%"
        class="cursor-pointer"
        loading="lazy"
        alt="Overview of the yard at 1530 Walker St"
      />
      <template #body>
        <img :src="propertyOverview" width="100%" loading="lazy" alt="Detailed view of the yard at 1530 Walker St" />
      </template>
    </UModal>

    <template v-for="(section, index) in yardSections" :key="index">
      <b>{{ section.title }}</b>
      <UModal :fullscreen="true" :title="section.title">
        <img
          :src="section.image"
          width="50%"
          class="cursor-pointer"
          loading="lazy"
          :alt="`Image of ${section.title}`"
        />
        <template #body>
          <img :src="section.image" width="100%" loading="lazy" :alt="`Detailed view of ${section.title}`" />
        </template>
      </UModal>
      <br />
    </template>
  </div>
</template>

<script setup lang="ts">
import drivewayHedges from "~/assets/images/yard/driveway-hedges.jpg";
import frontYard from "~/assets/images/yard/front-yard.jpg";
import playground from "~/assets/images/yard/playground.jpg";
import sideYard from "~/assets/images/yard/side-yard.jpg";
import upperBackyard from "~/assets/images/yard/upper-backyard.jpg";
import propertyOverview from "~/assets/images/yard/yardwork.png";

definePageMeta({
  layout: "yard",
});

useSeoMeta({ title: "Yardwork for 1530 Walker St" });

const yardSections = [
  { title: "Front Yard", image: frontYard },
  { title: "Side Yard", image: sideYard },
  { title: "Upper Backyard", image: upperBackyard },
  { title: "Driveway Hedges", image: drivewayHedges },
  { title: "Playground", image: playground },
];
</script>
