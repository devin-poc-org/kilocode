import { type ApiHandlerOptions } from "@roo-code/types"
import { BaseOpenAiCompatibleProvider } from "./base-openai-compatible-provider.js"
import {
	type OciGenaiModelId,
	ociGenaiDefaultModelId,
	ociGenaiModels,
} from "../../../packages/types/src/providers/oci-genai.js"

export class OciGenaiHandler extends BaseOpenAiCompatibleProvider<OciGenaiModelId> {
	constructor(options: ApiHandlerOptions) {
		super({
			...options,
			providerName: "OCI GenAI",
			baseURL: options.ociGenaiBaseUrl || `https://inference.generativeai.${options.ociGenaiRegion || "us-chicago-1"}.oci.oraclecloud.com/v1`,
			apiKey: options.ociGenaiApiKey,
			defaultProviderModelId: ociGenaiDefaultModelId,
			providerModels: ociGenaiModels,
			defaultTemperature: 0.5,
		})
	}
}
