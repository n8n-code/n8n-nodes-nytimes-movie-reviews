import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class NytimesMovieReviewsApi implements ICredentialType {
        name = 'N8nDevNytimesMovieReviewsApi';

        displayName = 'Nytimes Movie Reviews API';

        icon: Icon = { light: 'file:../nodes/NytimesMovieReviews/nytimes-movie-reviews.png', dark: 'file:../nodes/NytimesMovieReviews/nytimes-movie-reviews.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://api.nytimes.com/svc/movies/v2',
                        required: true,
                        placeholder: 'http://api.nytimes.com/svc/movies/v2',
                        description: 'The base URL of your Nytimes Movie Reviews API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'api-key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
