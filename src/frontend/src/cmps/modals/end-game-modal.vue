<template>
  <div class="end-game-modal">
    <div class="modal-content">
      <h3>End Game?</h3>
      <p>All players must agree to end the game.</p>
      <ul class="votes">
        <li v-for="p in players" :key="p._id">
          <span>{{ p.name }}</span>
          <span class="vote" :data-vote="votes[p._id]">
            {{ votes[p._id] === null ? 'Pending' : votes[p._id] ? 'Yes' : 'No' }}
          </span>
        </li>
      </ul>
      <div class="actions">
        <button class="yes" @click="$emit('vote', true)">Yes</button>
        <button class="no" @click="$emit('vote', false)">No</button>
        <button class="close" @click="$emit('close')">Close</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'end-game-modal',
  props: {
    players: Array,
    votes: Object,
  },
}
</script>

<style scoped>
.end-game-modal { position: fixed; inset: 0; background: rgba(0,0,0,.5); display:flex; align-items:center; justify-content:center; z-index: 1000; }
.modal-content { background: #fff; padding: 16px; border-radius: 8px; width: 340px; }
.votes { list-style: none; padding: 0; margin: 12px 0; }
.votes li { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #eee; }
.actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 12px; }
.yes { background: #67c23a; color: #fff; border: none; padding: 6px 10px; border-radius: 4px; }
.no { background: #f56c6c; color: #fff; border: none; padding: 6px 10px; border-radius: 4px; }
.close { background: #909399; color: #fff; border: none; padding: 6px 10px; border-radius: 4px; }
</style>


