#version 450

#extension GL_GOOGLE_include_directive : require
#extension GL_EXT_nonuniform_qualifier : require

#define USE_BINDLESS
#include "input_structures.glsl"


layout (location = 0) in vec3 inNormal;
layout (location = 1) in vec3 inColor;
layout (location = 2) in vec2 inUV;

layout (location = 3) in vec3 inWorldPos;

float calcShadow(vec3 worldPos, vec3 normal, vec3 lightDir) {
    vec4 fragPosLightSpace = sceneData.lightSpaceMatrix * vec4(worldPos, 1.0);
    vec3 projCoords = fragPosLightSpace.xyz / fragPosLightSpace.w;
    vec2 shadowUV = projCoords.xy * 0.5 + 0.5;

    if (shadowUV.x < 0.0 || shadowUV.x > 1.0 || shadowUV.y < 0.0 || shadowUV.y > 1.0 || projCoords.z <= 0.0 || projCoords.z >= 1.0) {
        return 0.0;
    }

    float bias = max(0.01 * (1.0 - dot(normal, lightDir)), 0.003);
    float currentDepth = projCoords.z - bias;

    float shadow = 0.0;
    vec2 texelSize = 1.0 / textureSize(shadowMap, 0);
    for (int x = -1; x <= 1; ++x) {
        for (int y = -1; y <= 1; ++y) {
            float pcfDepth = texture(shadowMap, shadowUV + vec2(x, y) * texelSize).r;
            // Only shadow if pcfDepth > 0.0 (meaning something actually rendered into the shadow map there)
            if (pcfDepth < 1.0 && currentDepth > pcfDepth) {
                shadow += 1.0;
            }
        }
    }
    return shadow / 9.0;
}


layout (location = 0) out vec4 outFragColor;

struct SHCoefficients {
    vec3 l00, l1m1, l10, l11, l2m2, l2m1, l20, l21, l22;
};

const SHCoefficients grace = SHCoefficients(
    vec3( 0.3623915,  0.2624130,  0.2326261 ),
    vec3( 0.1759131,  0.1436266,  0.1260569 ),
    vec3(-0.0247311, -0.0101254, -0.0010745 ),
    vec3( 0.0346500,  0.0223184,  0.0101350 ),
    vec3( 0.0198140,  0.0144073,  0.0043987 ),
    vec3(-0.0469596, -0.0254485, -0.0117786 ),
    vec3(-0.0898667, -0.0760911, -0.0740964 ),
    vec3( 0.0050194,  0.0038841,  0.0001374 ),
    vec3(-0.0818750, -0.0321501,  0.0033399 )
);

vec3 calcIrradiance(vec3 nor) {
    const SHCoefficients c = grace;
    const float c1 = 0.429043;
    const float c2 = 0.511664;
    const float c3 = 0.743125;
    const float c4 = 0.886227;
    const float c5 = 0.247708;
    return (
        c1 * c.l22 * (nor.x * nor.x - nor.y * nor.y) +
        c3 * c.l20 * nor.z * nor.z +
        c4 * c.l00 -
        c5 * c.l20 +
        2.0 * c1 * c.l2m2 * nor.x * nor.y +
        2.0 * c1 * c.l21  * nor.x * nor.z +
        2.0 * c1 * c.l2m1 * nor.y * nor.z +
        2.0 * c2 * c.l11  * nor.x +
        2.0 * c2 * c.l1m1 * nor.y +
        2.0 * c2 * c.l10  * nor.z
    );
}
 
void main() 
{
    vec3 sunDir = normalize(sceneData.sunlightDirection.xyz);
    float diff = max(dot(inNormal, sunDir), 0.0f);
    float sunPower = max(sceneData.sunlightDirection.w, 1.5f);

    vec3 irradiance = calcIrradiance(inNormal); 

    int colorID = materialData.colorTexID;
    vec3 color = inColor * texture(allTextures[colorID], inUV).xyz;

    float shadow = calcShadow(inWorldPos, normalize(inNormal), sunDir);

    vec3 directLight = color * diff * max(sceneData.sunlightColor.xyz, vec3(0.8f)) * sunPower * (1.0 - shadow * 0.75);
    vec3 ambientLight = color * max(irradiance * 0.35 + sceneData.ambientColor.xyz, vec3(0.22f));

    outFragColor = vec4(directLight + ambientLight, 1.0f);
}



