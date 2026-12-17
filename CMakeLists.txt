file(GLOB_RECURSE SRC_FILES
    "${CMAKE_CURRENT_SOURCE_DIR}/*.cpp"
    "${CMAKE_CURRENT_SOURCE_DIR}/*.h"
)

add_executable(MyGraphicEngineVulkan ${SRC_FILES})

set_property(TARGET MyGraphicEngineVulkan PROPERTY CXX_STANDARD 20)
target_compile_definitions(MyGraphicEngineVulkan PUBLIC GLM_FORCE_DEPTH_ZERO_TO_ONE)
target_include_directories(MyGraphicEngineVulkan PUBLIC "${CMAKE_CURRENT_SOURCE_DIR}")

target_link_libraries(MyGraphicEngineVulkan PUBLIC vma glm Vulkan::Vulkan fmt::fmt stb_image SDL2::SDL2 vkbootstrap imgui fastgltf::fastgltf vkguide_shared)

# Automatically copy assets, SDL2.dll, and compiled shaders next to MyGraphicEngineVulkan.exe
add_custom_command(TARGET MyGraphicEngineVulkan POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_directory
    "${PROJECT_SOURCE_DIR}/assets"
    "$<TARGET_FILE_DIR:MyGraphicEngineVulkan>/assets"
)

add_custom_command(TARGET MyGraphicEngineVulkan POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_if_different
    $<TARGET_FILE:SDL2::SDL2>
    $<TARGET_FILE_DIR:MyGraphicEngineVulkan>
)

add_custom_command(TARGET MyGraphicEngineVulkan POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_directory
    "${PROJECT_SOURCE_DIR}/shaders"
    "$<TARGET_FILE_DIR:MyGraphicEngineVulkan>/shaders"
)
