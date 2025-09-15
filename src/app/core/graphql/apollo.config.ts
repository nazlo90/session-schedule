import { inject } from '@angular/core';
import { provideHttpClient, HttpHeaders } from '@angular/common/http';
import { provideApollo } from 'apollo-angular';
import { InMemoryCache, ApolloClientOptions } from '@apollo/client/core';
import { HttpLink } from 'apollo-angular/http';
import { environment } from '../../../environments/environment';

export function apolloOptionsFactory(): ApolloClientOptions<unknown> {
  const httpLink = inject(HttpLink);

  return {
    link: httpLink.create({
      uri: environment.graphql.url,
      headers: new HttpHeaders({
        'x-api-key': environment.graphql.apiKey,
      }),
    }),
    cache: new InMemoryCache(),
    defaultOptions: {
      watchQuery: {
        fetchPolicy: 'cache-and-network'
      }
    },
  };
}

export const apolloProviders = [
  provideHttpClient(),
  provideApollo(apolloOptionsFactory)
];
