Error: ConnectionRefused: Unable to connect. Is the computer able to access the url?
# 运行时服务没有在运行；与模型名写法无关，先把运行时跑起来
Error: model 'qwen2.5-coder:99b' not found
# 服务在跑、模型名无效：OpenCode 侧声明了、运行时侧没有，核对两侧名字
Error: Model unavailable: ollama/qwen25c-16k
# 模型在运行时侧存在、OpenCode 侧未声明，补进接入配置即可