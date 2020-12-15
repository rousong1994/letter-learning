<template>
  <div class="notice-container">
    <el-row :gutter="20">
      <el-col :lg="8" :md="12" :sm="24" :xl="8" :xs="24">
        <el-card shadow="hover">
          <template #header>
            <span>Alert 警告</span>
          </template>
          <el-alert show-icon title="成功提示的文案" type="success" />
          <el-alert show-icon title="消息提示的文案" type="info" />
          <el-alert show-icon title="警告提示的文案" type="warning" />
          <el-alert show-icon title="错误提示的文案" type="error" />
        </el-card>
      </el-col>
      <el-col :lg="8" :md="12" :sm="24" :xl="8" :xs="24">
        <el-card shadow="hover">
          <template #header>
            <span>Message 消息提示</span>
          </template>
          <el-button plain @click="open2">成功</el-button>
          <el-button plain @click="open3">警告</el-button>
          <el-button plain @click="open1">消息</el-button>
          <el-button plain @click="open4">错误</el-button>
        </el-card>
      </el-col>
      <el-col :lg="8" :md="12" :sm="24" :xl="8" :xs="24">
        <el-card shadow="hover">
          <template #header>
            <span>Message 消息提示</span>
          </template>
          <el-button plain @click="open5">成功</el-button>
          <el-button plain @click="open6">警告</el-button>
          <el-button plain @click="open7">消息</el-button>
          <el-button plain @click="open8">错误</el-button>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
  export default {
    name: 'Notice',
    data() {
      return {}
    },
    methods: {
      open1() {
        this.$baseMessage('这是一条消息提示')
      },
      open2() {
        this.$baseMessage('恭喜你，这是一条成功消息', 'success')
      },
      open3() {
        this.$baseMessage('警告哦，这是一条警告消息', 'warning')
      },
      open4() {
        this.$baseMessage('错了哦，这是一条错误消息', 'error')
      },
      open5() {
        this.$baseNotify(
          '这是一条成功的提示消息',
          '成功',
          'success',
          'bottom-right'
        )
      },
      open6() {
        this.$baseNotify(
          '这是一条警告的提示消息',
          '警告',
          'warning',
          'bottom-right'
        )
      },
      open7() {
        this.$baseNotify(
          '这是一条消息的提示消息',
          '提示',
          'info',
          'bottom-right'
        )
      },
      open8() {
        this.$baseNotify(
          '这是一条错误的提示消息',
          '错误',
          'error',
          'bottom-right'
        )
      },
    },
  }
</script>
