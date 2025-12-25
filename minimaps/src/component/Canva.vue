<template>
  <div class="main">
    <div class="control-bar">
      <div class="left-controls">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari node..."
          class="search-input"
        />
        <button @click="runSearch" class="action-btn">
          Search
        </button>
      </div>
    </div>

    <div class="main-container">
      <div class="maps-row">
        <div
          class="map-wrapper"
          v-for="(map, index) in maps"
          :key="map.id"
          :class="{ inactive: isMapInactive(map) }"
        >
          <div class="map-title">
            {{ map.name }}
          </div>

          <div
            class="map-container"
            @click="addNode(index)"
          >
            <img
              :src="map.imageUrl"
              class="map-image"
              @load="(e) => onImageLoad(e, index)"
            />

            <svg
              class="node-layer"
              :width="map.displayWidth"
              :height="map.displayHeight"
            >
              <g
                v-for="node in map.nodes"
                :key="node.id"
                @click.stop="selectNode(node)"
              >
                <circle
                  :cx="node.x * map.scaleX"
                  :cy="node.y * map.scaleY"
                  :r="getNodeRadius(node)"
                  :fill="getNodeColor(node)"
                />
                <text
                  :x="node.x * map.scaleX + 8"
                  :y="node.y * map.scaleY - 8"
                  font-size="10"
                  fill="black"
                  pointer-events="none"
                >
                  {{ node.name }}
                </text>
              </g>
            </svg>
          </div>

          <!-- <div v-if="selectedNode" class="node-info">
            {{ selectedNode.name }}
            ({{ Math.round(selectedNode.x) }},
            {{ Math.round(selectedNode.y) }})
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>


<script>
export default {
  data() {
    return {
      searchQuery: '',
      selectedNode: null,
      activeNodeIds: new Set(),
      activeMapIds: new Set(),
      maps: [
        {
          id: 1,
          name: 'Lantai 1',
          imageUrl: new URL('../Denah/Lt1.png', import.meta.url).href,
          originalWidth: 1,
          originalHeight: 1,
          displayWidth: 250,
          displayHeight: 250,
          scaleX: 1,
          scaleY: 1,
          nodes: [],
          // SVG NODE KHUSUS LANTAI 1
          svgNodes: [
            { cx: 174, cy: 94, name: 'Kelas A'},
            { cx: 174, cy: 129, name: 'Kelas B' },
            { cx: 174, cy: 160, name: 'Kelas C' },
            { cx: 174, cy: 215, name: 'Kelas D' },
            { cx: 174, cy: 244, name: 'Kelas E' },
            { cx: 109, cy: 102, name: 'Kelas F' },
            { cx: 115, cy: 155, name: 'Kelas G' },
            { cx: 109, cy: 213,name: 'Kelas H' },
            { cx: 109, cy: 245, name: 'Kelas I' },
            { cx: 162, cy: 305, name: 'Kelas J' },
            { cx: 195, cy: 305, name: 'Kelas K' },
            { cx: 162, cy: 360, name: 'Kelas L' },
            { cx: 195, cy: 360, name: 'Kelas M' },
            { cx: 254, cy: 335, name: 'Kelas N' },
            { cx: 283, cy: 335, name: 'Kelas o' },
          ]
        },

        {
          id: 2,
          name: 'Lantai 2',
          imageUrl: new URL('../Denah/Lt2.png', import.meta.url).href,
          originalWidth: 1,
          originalHeight: 1,
          displayWidth: 250,
          displayHeight: 250,
          scaleX: 1,
          scaleY: 1,
          nodes: [],


          // SVG NODE KHUSUS LANTAI 2
          svgNodes: [
            { cx: 174, cy: 40,  name: 'Kelas A' },
            { cx: 174, cy: 75,  name: 'Kelas B' },
            { cx: 174, cy: 108, name: 'Kelas C' },
            { cx: 174, cy: 162, name: 'Kelas D' },
            { cx: 174, cy: 190, name: 'Kelas E' },
            { cx: 111, cy: 192, name: 'Kelas F' },
            { cx: 111, cy: 155, name: 'Kelas G' },
            { cx: 162, cy: 252, name: 'Kelas H' },
            { cx: 195, cy: 252, name: 'Kelas I' },
            { cx: 162, cy: 309, name: 'Kelas J' },
            { cx: 195, cy: 309, name: 'Kelas K' },
            { cx: 254, cy: 279, name: 'Kelas L' },
            { cx: 283, cy: 279, name: 'Kelas M' },
          ]

        }
      ]
    };
  },

  methods: {
    onImageLoad(e, index) {
      const map = this.maps[index];
      map.originalWidth = e.target.naturalWidth;
      map.originalHeight = e.target.naturalHeight;
      map.scaleX = map.displayWidth / map.originalWidth;
      map.scaleY = map.displayHeight / map.originalHeight;

      if (map.nodes.length === 0) {
        map.svgNodes.forEach(n => {
          this.addNodeFromSvg(map, n.cx, n.cy, n.name);
        });
      }
    },

    addNodeFromSvg(map, cx, cy, name) {
      map.nodes.push({
        id: Date.now() + Math.random(),
        name,
        x: cx / map.scaleX,
        y: cy / map.scaleY
      });
    },

    addNode() {
      /* placeholder agar tidak error */
    },

    selectNode(node) {
      this.selectedNode = node;
    },

    runSearch() {
      const q = this.searchQuery.trim().toLowerCase();
      this.activeNodeIds.clear();
      this.activeMapIds.clear();
      if (!q) return;

      this.maps.forEach(map => {
        map.nodes.forEach(node => {
          if (node.name.toLowerCase().includes(q)) {
            this.activeNodeIds.add(node.id);
            this.activeMapIds.add(map.id);
          }
        });
      });
    },

    getNodeColor(node) {
      if (this.activeNodeIds.size === 0) return 'red';
      return this.activeNodeIds.has(node.id) ? 'orange' : '#999';
    },

    isMapInactive(map) {
      if (this.activeMapIds.size === 0) return false;
      return !this.activeMapIds.has(map.id);
    },
    getNodeRadius(node) {
      // default
      let base = 6;

      // tidak sedang search
      if (this.activeNodeIds.size === 0) return base;

      // node hasil search → membesar
      return this.activeNodeIds.has(node.id) ? 9 : base;
    }


  }
};
</script>


<style>
.main {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.control-bar {
  width: 1300px;
  display: flex;
  justify-content: flex-start; /* mulai dari kiri */
  align-items: center;
  margin-bottom: 10px;
}

.left-controls {
  display: flex;
  align-items: center;
  gap: 15px; /* jarak input dan tombol */
}

.main-container {
  width: 1400px;
  height: 700px;
  background: #0f574e;
  display: flex;
  justify-content: center;
  border-radius: 50px;
  align-items: center;
}

.maps-row {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.map-wrapper {
  width: 400px;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  
}
.map-wrapper.inactive {
  opacity: 0.4;
}

.map-container {
  width: 400px;
  height: 400px;
  position: relative;
  background: #f0f0f0;
  overflow: hidden;
  border: 2px solid #444;
  border-radius: 10px;

}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  pointer-events: none;
}

.node-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 400px;
  height: 400px;
}

.node-info {
  margin-top: 8px;
  padding: 6px 10px;
  background: white;
  border: 1px solid #999;
  border-radius: 6px;
}
.map-title {
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 10px;
  text-align: center;
  color: #ffffff;
}

.search-input {
  padding: 10px 50px;
  border-radius: 50px;
  border: none;
  width: 200px;
  height: 30px;
  background-color: white;
  color: #444;
}
.action-btn {
  border-radius: 20px;
  border: none;
  width: 200px;
  height: 45px;
  background: #007083;
  color: white;
  cursor: pointer;
}
</style>
