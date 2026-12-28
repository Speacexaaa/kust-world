# 人物制作底本

仅用于虚构成年角色的三维制作。无网络运行依赖，未接入在线人物服务。每个样本的骨架、表情、造型、材质、权重和简化数据在本机生成。保留第一篇已有的人物，单独制作新的表演用角色。

- 延用项目 work/data16 的 MakeHuman HM08 基础拓扑、体型增量、顶点分组与权重。该目录内保留原授权。这里重用 work/models16/students.py 和 tailor.py 的解析、标定方法。
- [MakeHuman 官方资源包目录](https://static.makehumancommunity.org/assets/assetpacks.html)的 [系统素材 CC0 子集](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html)，本地 cc0/makehuman_system_assets_cc0.zip，SHA-256 b542127a8e25547c7c29c19f2d1d2adb9a664c80396ecd694095dbc8028a0107。选取服装、皮肤、发片、眼、眉睫与牙齿。未引入 CC-BY 子包。
- Mika Suominen 的 [Faceunits01](https://static.makehumancommunity.org/assets/assetpacks/faceunits01.html) 及 [Visemes01](https://static.makehumancommunity.org/assets/assetpacks/visemes01.html)，本地 cc0/faceunits01.zip 与 cc0/visemes01.zip，SHA-256 d113107bd7eb59f3af4df6fc0ec29bfcc593f496d0b336aec14f086a80ce7146、f61f4f36bb4fe43486efa2a644eea9d6760e510bde10eecc97a4ddf28424e4d3。全部 52 和 22 个条目及上述 94 个系统条目均已核对包内 packs 授权字段为 CC0，ZIP 完整性通过。
- 使用独立角色工作副本、近景调整和 Blender 分级烘焙方法。场景不需要启动 Blender。没有调用或覆盖 Lin 的模型、发丝、材质或摄影棚。

原始包只作重建底本。素材来源链接只供核对，不是加载地址。工作副本在项目 temp 目录。运行用的已着装模型和材质在 local 目录。
