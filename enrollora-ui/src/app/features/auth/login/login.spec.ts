
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { Subject } from 'rxjs';
import { Login } from './login';
import { AuthService } from '../../../core/auth/auth.service';
import { Router } from '@angular/router';

describe('Login', () => {

  let component: Login;
  let fixture: ComponentFixture<Login>;

  const authServiceMock = {
    login: vi.fn(),
    register: vi.fn()
  };

  const routerMock = {
    navigate: vi.fn()
  };
  async function enterValidForm() {
    const emailInput = fixture.nativeElement.querySelector(
      'input[name="email"]'
    ) as HTMLInputElement;

    const passwordInput = fixture.nativeElement.querySelector(
      'input[name="password"]'
    ) as HTMLInputElement;

    emailInput.value = 'student@test.com';
    emailInput.dispatchEvent(new Event('input'));

    passwordInput.value = 'Password123';
    passwordInput.dispatchEvent(new Event('input'));

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }
  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [Login],

      providers: [
        {
          provide: AuthService,
          useValue: authServiceMock
        },
        {
          provide: Router,
          useValue: routerMock
        }
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  // Test 1: Component creation
  it('should create the login component', () => {

    expect(component).toBeTruthy();

  });

  // Test 2: Initial values
  it('should have initial values', () => {

    expect(component.loginRequest).toEqual({
      email: '',
      password: ''
    });

    expect(component.isLoading).toBe(false);

    expect(component.errorMessage).toBe('');

  });

// Test 3: Admin login
it('should navigate to admin dashboard after admin login', () => {

  authServiceMock.login.mockReturnValue(
    of({
      token: 'admin-token',
      role: 'Administrator',
      name: 'Admin',
      email: 'admin@test.com',
      expiresAt: ''
    })
  );

  component.onLogin();

  expect(routerMock.navigate).toHaveBeenCalledWith([
    '/admin/dashboard'
  ]);

});

// Test 4: Student login
it('should navigate to student dashboard after student login', () => {

  authServiceMock.login.mockReturnValue(
    of({
      token: 'student-token',
      role: 'Student',
      name: 'Student',
      email: 'student@test.com',
      expiresAt: ''
    })
  );

  component.onLogin();

  expect(routerMock.navigate).toHaveBeenCalledWith([
    '/student/dashboard'
  ]);

});

// Test 5: API error
it('should display server error message', () => {

  authServiceMock.login.mockReturnValue(
    throwError(() => ({
      error: {
        detail: 'Invalid email or password'
      }
    }))
  );

  component.onLogin();

  expect(component.errorMessage).toBe(
    'Invalid email or password'
  );

});

// Test 6: Generic error
it('should display fallback error message', () => {

  authServiceMock.login.mockReturnValue(
    throwError(() => ({
      error: {}
    }))
  );

  component.onLogin();

  expect(component.errorMessage).toBe(
    'Something went wrong. Please try again.'
  );

});

// Test 7: Loading state
it('should set loading to true while login request is pending', () => {

  const loginSubject = new Subject<any>();

  authServiceMock.login.mockReturnValue(loginSubject);

  component.onLogin();

  expect(component.isLoading).toBe(true);

});

// Test 8: Successful response
it('should set loading to false after successful login', () => {

  const loginSubject = new Subject<any>();

  authServiceMock.login.mockReturnValue(loginSubject);

  component.onLogin();

  expect(component.isLoading).toBe(true);

  loginSubject.next({
    token: 'student-token',
    role: 'Student',
    name: 'Student',
    email: 'student@test.com',
    expiresAt: ''
  });

  expect(component.isLoading).toBe(false);

});

// Test 9: Login button rendering
it('should display Login button', () => {

  const button: HTMLButtonElement =
    fixture.nativeElement.querySelector('button');

  expect(button.textContent).toContain('Login');

});

// Test 10: Empty form
it('should disable login button when form is empty', () => {

  const button: HTMLButtonElement =
    fixture.nativeElement.querySelector('button');

  expect(button.disabled).toBe(true);

});

// Test 11: Valid form
it('should enable login button when form is valid', async () => {

  await enterValidForm();

  const button: HTMLButtonElement =
    fixture.nativeElement.querySelector('button');

  expect(button.disabled).toBe(false);

});

// Test 12: Button click
it('should call onLogin when login button is clicked', async () => {

  await enterValidForm();

  const onLoginSpy = vi.spyOn(component, 'onLogin');

  const button: HTMLButtonElement =
    fixture.nativeElement.querySelector('button');

  button.click();

  expect(onLoginSpy).toHaveBeenCalled();

});

// Test 13: Loading state
it('should disable button and display Logging in while loading', async () => {

  component.isLoading = true;

  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();

  const button: HTMLButtonElement =
    fixture.nativeElement.querySelector('button');

  console.log('isLoading:', component.isLoading);
  console.log('Button HTML:', button.innerHTML);

  expect(component.isLoading).toBe(true);
  expect(button.disabled).toBe(true);
  expect(button.textContent).toContain('Logging in...');

});


});
