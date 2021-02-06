<template>
  <div class="iframe-search-container">
    <el-row :gutter="20">
      <el-col
        :lg="{ span: 12, offset: 6 }"
        :md="{ span: 20, offset: 2 }"
        :sm="{ span: 20, offset: 2 }"
        :xl="{ span: 12, offset: 6 }"
        :xs="24"
      >
        <el-form
          ref="form"
          label-position="top"
          :model="form"
          :rules="rules"
          class="demo-form"
          label-width="100px"
        >
          <el-form-item label="请输入跳转url" prop="url">
            <el-input v-model="form.url" placeholder="https://www.baidu.com" />
          </el-form-item>
          <el-form-item label="请输入跳转后自动改名的Title" prop="title">
            <el-input v-model="form.title" placeholder="百度" />
          </el-form-item>
          <el-button
            icon="el-icon-search"
            native-type="submit"
            type="primary"
            @click="handleClick"
          >
            查询
          </el-button>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script>
  export default {
    name: 'IframeSearch',
    data() {
      return {
        rules: {
          resource: [
            { required: true, message: '请输入跳转url', trigger: 'blur' },
          ],
          description: [
            {
              required: true,
              message: '请输入跳转后自动改名的Title',
              trigger: 'blur',
            },
          ],
        },
        form: {
          url: null,
          title: null,
        },
      }
    },
    methods: {
      handleClick() {
        this.$refs['form'].validate((valid) => {
          if (valid) {
            this.$router.push({
              path: '/vab/iframe/view',
              query: this.form,
            })
          }
        })
      },
    },
  }
</script>

<style lang="scss" scoped>
  .iframe-search-container {
    .demo-form {
      margin-top: 10px;
    }
  }
</style>
