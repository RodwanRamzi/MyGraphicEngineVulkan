# MyGraphicEngineVulkan

A modern C++20 / Vulkan 1.3 Physically Based Rendering (PBR) and real-time shadow engine built for learning and uncapped high-FPS rendering on desktop GPUs.

![Vulkan PBR Scene 1](screenshots/vulkan_pbr_01.png)
![Vulkan PBR Scene 2](screenshots/vulkan_pbr_02.png)

## Key Features

- **Modern Vulkan 1.3 Core:** Dynamic Rendering (`vkCmdBeginRendering`), Synchronization2 (`vkCmdPipelineBarrier2`), Buffer Device Address (BDA), and Bindless Descriptor Indexing.
- **Real-Time Directional Shadow Mapping:** 2048×2048 D32_SFLOAT depth-only pass with 3×3 PCF soft shadow filtering in GLSL (`mesh_pbr.frag`).
- **.glb Scene Graph & PBR Materials:** Loads hierarchical `.glb` scenes (560k+ triangles) via fastgltf with metallic-roughness textures, alpha-blended light volumes, and spherical harmonics irradiance.
- **Frustum Culling & Draw Sorting:** Bounding-sphere frustum culling and opaque/transparent pass separation.
- **Interactive ImGui Controls:** Real-time sun direction, sun color/intensity, ambient lighting, shadow focus, and live frame performance metrics.

## Controls

- **W / A / S / D:** Move camera
- **Right Mouse Button + Drag:** Look around
- **Left Shift:** Boost camera movement speed
- **ImGui Panels:** Adjust sun direction, sun intensity, sun/ambient colors, shadow focus, and background compute shaders in real time

## Tech Stack

- **Language & Build:** C++20, CMake, NMake / MSVC
- **Graphics & Windowing:** Vulkan 1.3 SDK, SPIR-V (glslangValidator), SDL2, GLM
- **Libraries:** Vulkan Memory Allocator (VMA), vk-bootstrap, fastgltf, stb_image, Dear ImGui, fmt

## Build Instructions (Windows)

1. Install the Vulkan SDK (1.3+) and Visual Studio 2022 (with C++20 build tools).
2. Run `build_vulkan.bat` from the repository root to configure CMake, compile GLSL shaders to `.spv`, and build `bin\MyGraphicEngineVulkan.exe`.

## Credits & License

- Core Vulkan 1.3 initialization, VMA setup, and `.glb` loader architecture adapted from [vkguide.dev](https://vkguide.dev) (Victor Blanco, MIT License).
- Extended by RodwanRamzi with real-time 2048×2048 PCF directional shadow mapping, interactive ImGui lighting & shadow focus controls, uncapped present mode (`VK_PRESENT_MODE_IMMEDIATE_KHR`), and standalone CMake build automation.
