<template>
  <el-col :span="24">
    <el-card class="page-header" shadow="never">
      <el-avatar :src="avatar" class="page-header-avatar"></el-avatar>
      <div class="page-header-tip">
        <p class="page-header-tip-title">
          {{ handleTips }}
        </p>
        <p class="page-header-tip-description">{{ description }}</p>
      </div>
    </el-card>
  </el-col>
</template>
<script>
  import { useStore } from 'vuex'
  import { getList } from '@/api/description'
  import { ref, computed } from 'vue'

  export default {
    setup() {
      const store = useStore()
      const avatar = computed(() => store.getters['user/avatar'])
      const username = computed(() => store.getters['user/username'])

      const description = ref('')

      const fetchData = async () => {
        const { data } = await getList()
        description.value = data.description
      }
      fetchData()

      const handleTips = computed(() => {
        const hour = new Date().getHours()
        return hour < 8
          ? `早上好 ${username.value}，又是元气满满的一天。`
          : hour <= 11
          ? `上午好 ${username.value}，看到你我好开心。`
          : hour <= 13
          ? `中午好 ${username.value}，忙碌了一上午，记得吃午饭哦。`
          : hour < 18
          ? `下午好 ${username.value}，你一定有些累了，喝杯咖啡提提神。`
          : `晚上好 ${username.value}，愿你天黑有灯，下雨有伞。`
      })

      return {
        avatar,
        username,
        handleTips,
        description,
      }
    },
  }
</script>
<style lang="scss" scoped>
  .page-header {
    :deep() {
      .el-card__body {
        display: flex;
        align-items: center;
      }
    }

    &-avatar {
      width: 64px;
      height: 64px;
      margin-right: 16px;
      border-radius: 50%;
    }

    &-tip {
      width: calc(100% - 80px);
      vertical-align: middle;

      &-title {
        margin-bottom: 12px;
        font-size: 20px;
        font-weight: bold;
        color: #3c4a54;
      }

      &-description {
        font-size: $base-font-size-default;
        color: #808695;
      }
    }
  }
</style>
