# Session Scheduling Application - Architecture Notes

## Overview
This is an Angular-based session scheduling application that provides a multi-step booking flow for users to schedule sessions with hosts. The application uses modern Angular features, GraphQL for data fetching, and Tailwind CSS for styling.

## Architecture Decisions

### 1. Framework & Technology Stack

**Decision**: Angular 20.2.0 with standalone components
- **Rationale**: Angular provides robust tooling, TypeScript support, and enterprise-grade features
- **Trade-off**: Larger bundle size compared to lighter frameworks, but provides better developer experience and maintainability
- **Standalone Components**: Using Angular's standalone component architecture for better tree-shaking and modularity

**Decision**: GraphQL with Apollo Client
- **Rationale**: Provides type-safe data fetching, efficient caching, and real-time capabilities
- **Trade-off**: Additional complexity compared to REST APIs, but offers better developer experience with generated types
- **Implementation**: Using `apollo-angular` for Angular integration

**Decision**: Tailwind CSS for styling
- **Rationale**: Utility-first CSS framework provides rapid development and consistent design system
- **Trade-off**: Larger CSS bundle in development, but optimized in production builds
- **Implementation**: Using Tailwind CSS v4 with PostCSS integration

### 2. State Management

**Decision**: Custom state service using RxJS BehaviorSubject
- **Rationale**: Simple state management for the multi-step flow without the complexity of NgRx
- **Implementation**: `SchedulerStateService` manages step progression and form data
- **Trade-off**: Less sophisticated than NgRx, but sufficient for this application's complexity

```typescript
// State structure
interface SchedulerState {
  step: number;
  selectedDate?: string;
  selectedTime?: TimeRange;
  sessionPage?: SessionPage;
}
```

**Decision**: Signal-based reactive programming
- **Rationale**: Angular's new signal system provides better performance and simpler reactive patterns
- **Implementation**: Using `toSignal()` and `toObservable()` for seamless RxJS integration

### 3. Component Architecture

**Decision**: Feature-based folder structure
- **Structure**:
  ```
  src/app/
  ├── core/           # Services, GraphQL config
  ├── features/       # Feature modules
  ├── shared/         # Reusable components, pipes, utils
  └── assets/         # Static assets
  ```

**Decision**: Multi-step wizard pattern
- **Implementation**: 4-step booking flow (Date → Time → Confirm → Done)
- **Benefits**: Clear user journey, progressive data collection
- **Trade-off**: More complex state management, but better UX

**Decision**: Component composition over inheritance
- **Rationale**: Angular's component-based architecture promotes reusability
- **Implementation**: Shared components like `CalendarComponent` and `AmPmTimePipe`

### 4. Data Flow & API Design

**Decision**: GraphQL queries for data fetching
- **Queries**: `GET_SESSION_PAGE`, `GET_AVAILABLE_DATE_TIMES`
- **Benefits**: Type-safe, efficient data fetching, automatic caching
- **Implementation**: Using Apollo Client with `cache-and-network` fetch policy

**Decision**: UUID-based session identification
- **Rationale**: Stateless session management, better scalability
- **Implementation**: Using `uuid` library for session ID generation

### 5. UI/UX Decisions

**Decision**: Desktop-first responsive design
- **Rationale**: Primary use case is desktop booking
- **Trade-off**: Limited mobile optimization (acknowledged limitation)
- **Implementation**: Fixed-width layout with Tailwind responsive utilities

**Decision**: Calendar integration
- **Library**: `angular-calendar` for date selection
- **Rationale**: Provides professional calendar UI with accessibility features
- **Trade-off**: Additional dependency, but saves development time

**Decision**: Timezone-aware scheduling
- **Implementation**: Custom `getCurrentTimezone` utility using `Intl.DateTimeFormat`
- **Benefits**: Accurate time display across different timezones
- **Complexity**: Requires careful handling of timezone conversions

### 6. Development & Build Configuration

**Decision**: Angular CLI with custom build configuration
- **Bundle Size Limits**: 500kB initial warning, 1MB error limit
- **Optimization**: Production builds with output hashing
- **Development**: Source maps enabled, optimization disabled

**Decision**: Prettier configuration
- **Settings**: 100 character line width, single quotes
- **Angular-specific**: HTML parser override for template formatting

### 7. Testing Strategy

**Decision**: Jasmine + Karma for unit testing
- **Rationale**: Angular's default testing stack provides good integration
- **Coverage**: Component testing with Angular Testing Utilities
- **Trade-off**: No E2E testing framework configured (acknowledged gap)

## Known Limitations & Trade-offs

### 1. Mobile Responsiveness
- **Limitation**: Poor mobile version implemented
- **Impact**: Limited accessibility on mobile devices
- **Future Consideration**: Responsive design implementation needed

### 2. Date Validation
- **Current Behavior**: Past dates are not validated (left for testing purposes)
- **Rationale**: No future dates available in test data
- **Future Consideration**: Implement proper date validation

### 3. Error Handling
- **Current State**: Basic error handling in GraphQL queries
- **Gap**: No comprehensive error boundary or user-friendly error messages
- **Future Consideration**: Implement global error handling strategy

### 4. Accessibility
- **Current State**: Basic accessibility with semantic HTML
- **Gap**: No comprehensive ARIA labels or keyboard navigation
- **Future Consideration**: Full accessibility audit and implementation

### 5. Performance
- **Current State**: No lazy loading or code splitting
- **Impact**: Larger initial bundle size
- **Future Consideration**: Implement route-based lazy loading

## Technical Debt & Future Improvements

### 1. State Management
- **Current**: Simple BehaviorSubject-based state
- **Future**: Consider NgRx for complex state management if application grows

### 2. Component Testing
- **Current**: Basic component tests
- **Future**: Comprehensive test coverage including integration tests

### 3. Internationalization
- **Current**: English-only
- **Future**: i18n implementation for multi-language support

### 4. Real-time Features
- **Current**: Static data fetching
- **Future**: WebSocket integration for real-time availability updates

## Dependencies Analysis

### Core Dependencies
- **Angular 20.2.0**: Latest stable version with modern features
- **Apollo Client 3.14.0**: GraphQL client with caching
- **Tailwind CSS 4.1.13**: Latest version with improved performance
- **RxJS 7.8.0**: Reactive programming library

### UI Libraries
- **angular-calendar**: Professional calendar component
- **date-fns**: Modern date utility library
- **uuid**: Unique identifier generation

### Development Tools
- **Angular CLI**: Build and development tooling
- **TypeScript 5.9.2**: Type safety and modern JavaScript features
- **Karma + Jasmine**: Testing framework

## Security Considerations

### 1. Input Validation
- **Current**: Basic GraphQL input validation
- **Gap**: No client-side input sanitization
- **Future**: Implement comprehensive input validation

### 2. Data Privacy
- **Current**: No explicit data privacy measures
- **Future**: GDPR compliance and data protection implementation

## Deployment Considerations

### 1. Build Optimization
- **Production**: Output hashing, bundle optimization
- **Development**: Source maps, no optimization for faster builds

### 2. Environment Configuration
- **Current**: Basic environment files
- **Future**: Comprehensive environment-specific configurations

---

*This document reflects the current state of the application and should be updated as the project evolves.*
