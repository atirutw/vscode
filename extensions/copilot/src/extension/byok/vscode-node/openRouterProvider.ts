/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/
import { CancellationToken, LanguageModelChatMessage, LanguageModelChatMessage2, LanguageModelResponsePart2, Progress, ProvideLanguageModelChatResponseOptions } from 'vscode';
import { ILogService } from '../../../platform/log/common/logService';
import { AbstractLanguageModelChatProvider, ExtendedLanguageModelChatInformation, LanguageModelChatConfiguration } from './abstractLanguageModelChatProvider';
import { IBYOKStorageService } from './byokStorageService';

export class OpenRouterLMProvider extends AbstractLanguageModelChatProvider {
	public static readonly providerName = 'OpenRouter';

	constructor(
		byokStorageService: IBYOKStorageService,
		@ILogService logService: ILogService
	) {
		super(
			OpenRouterLMProvider.providerName.toLowerCase(),
			OpenRouterLMProvider.providerName,
			undefined,
			byokStorageService,
			logService
		);
	}

	async provideLanguageModelChatResponse(model: ExtendedLanguageModelChatInformation<LanguageModelChatConfiguration>, messages: Array<LanguageModelChatMessage | LanguageModelChatMessage2>, options: ProvideLanguageModelChatResponseOptions, progress: Progress<LanguageModelResponsePart2>, token: CancellationToken): Promise<void> {
		// TODO
	}

	async provideTokenCount(model: ExtendedLanguageModelChatInformation<LanguageModelChatConfiguration>, text: string | LanguageModelChatMessage | LanguageModelChatMessage2, token: CancellationToken): Promise<number> {
		// TODO
		return 0;
	}

	protected getAllModels(silent: boolean, apiKey: string | undefined, configuration: LanguageModelChatConfiguration | undefined): Promise<ExtendedLanguageModelChatInformation<LanguageModelChatConfiguration>[]> {
		// TODO
		return Promise.resolve([]);
	}

}
