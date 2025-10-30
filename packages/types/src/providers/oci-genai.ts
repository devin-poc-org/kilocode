import type { ModelInfo } from "../model.js"

export type OciGenaiModelId = keyof typeof ociGenaiModels

export const ociGenaiDefaultModelId: OciGenaiModelId = "cohere.command-r-plus"

export const ociGenaiModels = {
	"meta.llama-3.1-70b-instruct": {
		maxTokens: 8192,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.6,
		outputPrice: 0.6,
		description: "Meta Llama 3.1 70B Instruct model on OCI GenAI, 128K context.",
	},
	"meta.llama-3.1-405b-instruct": {
		maxTokens: 8192,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 3.0,
		outputPrice: 3.0,
		description: "Meta Llama 3.1 405B Instruct model on OCI GenAI, 128K context.",
	},
	"cohere.command-r-plus": {
		maxTokens: 4096,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 3.0,
		outputPrice: 15.0,
		description: "Cohere Command R+ model on OCI GenAI, 128K context.",
	},
	"cohere.command-r-08-2024": {
		maxTokens: 4096,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 0.15,
		outputPrice: 0.6,
		description: "Cohere Command R (08-2024) model on OCI GenAI, 128K context.",
	},
	"cohere.command-r-plus-08-2024": {
		maxTokens: 4096,
		contextWindow: 131072,
		supportsImages: false,
		supportsPromptCache: false,
		inputPrice: 2.5,
		outputPrice: 10.0,
		description: "Cohere Command R+ (08-2024) model on OCI GenAI, 128K context.",
	},
} as const satisfies Record<string, ModelInfo>
