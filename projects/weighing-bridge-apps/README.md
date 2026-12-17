# Dakara Weighbridge

Dakara Weighbridge is a Flutter desktop application for operating and managing truck weighing transactions. It is primarily built and packaged for **Windows x64**, with local SQLite storage, serial-port integration for weighing indicators, role-based workspaces, transaction documentation, reporting, and license activation.

The application connects operational weighing activity with master data and approval workflows. It supports customer and supplier management, products, accounts, weighing transactions, manual tokens, notifications, transaction reports, PDF/slip printing, Excel/export features, configurable company branding, and hardware-device configuration.

## Main Features

### Authentication and Roles

- Role-based login through a local account database.
- Supported workspaces:
  - **Operator**: weighing transactions, reports, master data, and operator utilities.
  - **Supervisor**: reports, master data, user management, notifications, and token controls.
  - **Manager**: reports, master data, user management, notifications, and token administration.
  - **Technician/Engineer**: serial port setup, indicator configuration, company settings, branding, and diagnostic tools.
- Demo login for operator UI testing.
- Session state is retained through `SharedPreferences`.
- Login history is stored locally.

### Weighing Transactions

- Create incoming and outgoing transactions.
- Capture gross, tare, netto, and post-cut netto weights.
- Record vehicle plate, driver, supplier, customer, product, ticket number, and additional fields.
- Record delivery documents, container numbers, temperature, price, and total price.
- Maintain draft and final transaction states.
- Search and review recent transactions.
- Capture weight values directly from a connected weighing indicator.
- Support manual weighing mode and print-count tracking.

### Scale and Serial-Port Integration

- Detect available Windows serial ports.
- Configure:
  - Port
  - Baud rate
  - Parity
  - Data bits
  - Stop bits
  - Indicator type
  - Parsing and delimiter codes
- Reader support for common indicator configurations, including CAS and GST-9800 modes.
- Live value processing and numeric weight extraction.
- Multiple weighing-device records can be stored in SQLite.

### Master Data

- Accounts
- Customers
- Products
- Suppliers
- Company logo and company details

### Reports and Document Output

- Filter transactions by relevant report criteria.
- Preview and print transaction slips.
- Generate PDF reports and transaction documents.
- Export/report workflows using PDF and Excel-related libraries.
- Print-count information is recorded per transaction.
- Data preview and report pages are separated into reusable widgets/controllers.

### Tokens and Notifications

- Generate manual tokens with expiry and usage information.
- Submit token requests for approval.
- Track token usage history.
- Show notification status and unread counts.
- Allow role-specific token access and approval behavior.

### License and Activation

- Windows Registry-based license verification.
- License and signature validation using an RSA public key.
- Installation ID derived from local computer hardware identifiers.
- Application startup checks:
  - License/signature validity
  - Installation ID match
  - License binding to the installation
- Runs in a non-activated view until all verification checks pass.

### Interface and Localization

- Light and dark themes.
- English and Indonesian localization.
- Custom Rubik font.
- Desktop window sizing, maximizing, and close behavior.
- Customized application icon, branding assets, and role illustrations.

## Technology Stack

| Area | Technology |
|---|---|
| UI framework | Flutter / Dart |
| Primary platform | Windows desktop (x64) |
| Local database | SQLite through `sqflite_common_ffi` |
| State/session | `provider`, `ValueNotifier`, `SharedPreferences` |
| Serial communication | `flutter_libserialport` |
| PDF | `pdf`, `printing` |
| Excel | `excel`, `syncfusion_flutter_xlsio` |
| Charts | `fl_chart` |
| Cryptography | `crypto`, `pointycastle` |
| Windows integration | `win32`, Registry API |
| Desktop windowing | `window_manager`, `bitsdojo_window`, `desktop_window` |
| Installer | Inno Setup |

## Project Structure

```text
lib/
  main.dart                         Application startup and license gate
  dashboard.dart                   Role-based dashboard routing
  non_activate_app.dart            License activation/non-activated view
  Entities/                        Role and account domain classes
  Exception/                       Authentication, token, and transaction exceptions
  Help/                            Help Center content/search
  Json/                            JSON entity/data models
  Menu/                            Menu definitions
  Pages/
    login.dart                     Login and demo access
    mgr_pages/                     Manager dashboard
    opt_pages/                     Operator transaction, report, and data pages
    spv_pages/                     Supervisor dashboard
    tec_pages/                     Technician/device configuration
    commons/                       Shared report, notification, token, user, and help UI
  Services/
    auth_service.dart              Login/logout and demo session handling
    config_service.dart            Device/company configuration JSON
    license_service.dart           Hardware ID and license ID generation
    registry_service.dart          Windows Registry and RSA verification
    serial_service.dart            Serial port input and weight parsing
    role_display_service.dart      Role display-name management
    logo_service.dart              Company logo storage/loading
  SQLite/
    db_helper.dart                 Database schema and data operations
  Themes/
    app_themes.dart                Light/dark theme definitions
  features/
    report/                        Report preview/export implementation
    transaction/                   Print, PDF, and clipboard implementation
  l10n/                            Indonesian/English generated localization
assets/
  default_config.json              Initial serial and company configuration
  fonts/rubik/                     Rubik font files
  *.jpeg / *.png                   UI and company/role branding assets
windows/                           Flutter Windows runner and CMake configuration
android/, ios/, macos/, linux/     Flutter platform scaffolding
installer.iss                     Inno Setup installer definition
another_installer.iss            Alternate installer definition
build/                             Generated build output
output/                            Generated installer output
```

## Local Data

The application uses application documents storage for SQLite and stores the database as:

```text
<Application Documents>/daprin.db
```

The database is initialized by `DbHelper` and contains these main tables:

| Table | Purpose |
|---|---|
| `account` | Login accounts and account roles |
| `customer` | Customer master data |
| `product` | Product master data |
| `supplier` | Supplier master data |
| `transaction` | Incoming/outgoing weighing transactions |
| `manual_tokens` | Time-limited manual access tokens |
| `token_requests` | Token request and approval records |
| `token_usage_history` | Token usage audit records |
| `login_history` | User login history |
| `notifications` | Role/user notifications |
| `company_logo` | Active company logo path |
| `weighing_devices` | Serial weighing device configurations |

The database is created automatically on first run and upgraded through the database version defined in `DbHelper`.

## Application Configuration

`ConfigService` creates and reads:

```text
C:\ProgramData\Daprin\config.json
```

The default configuration is loaded from `assets/default_config.json`. It includes:

```json
{
  "serial": {
    "port": "",
    "baudRate": 9600,
    "parity": 0,
    "dataBits": 8,
    "stopBits": 1,
    "indicatorWeight": "",
    "parsingCode": "",
    "secondParsingCode": "",
    "junctionBox": "",
    "loadCell": ""
  },
  "company": {
    "name": "",
    "address": "",
    "logo": ""
  }
}
```

Technician users can update serial and company configuration through the application. The configuration is shared across weighing and report workflows.

## Prerequisites

Install the following for Windows development:

- Windows 10 or Windows 11
- Flutter SDK compatible with Dart `^3.7.2`
- Visual Studio 2022 with the **Desktop development with C++** workload
- Windows 10/11 SDK
- A serial weighing indicator or COM-port test source
- Inno Setup, if producing a Windows installer

Verify the environment:

```powershell
flutter doctor
flutter --version
```

## Setup and Development

1. Clone the repository.

   ```powershell
   git clone https://github.com/Heptic005/cobacoba_ver2.git
   cd cobacoba_ver2
   ```

2. Download the Flutter packages.

   ```powershell
   flutter pub get
   ```

3. Confirm Windows desktop support is enabled.

   ```powershell
   flutter config --enable-windows-desktop
   flutter devices
   ```

4. Run the application.

   ```powershell
   flutter run -d windows
   ```

For a desktop build:

```powershell
flutter build windows --release
```

The primary release executable is generated under:

```text
build\windows\x64\runner\Release\dakara_weighbridge.exe
```

## Installer

`installer.iss` uses Inno Setup to package the complete Flutter Windows release. It is configured for:

- x64 Windows
- Administrator privileges
- Install location: `C:\Program Files (x86)\Dakara\Weighbridge` for the 32-bit Inno Setup default path behavior
- Desktop and Start Menu shortcuts
- Registry installation metadata

Expected build steps:

1. Build the release application:

   ```powershell
   flutter build windows --release
   ```

2. Compile `installer.iss` using Inno Setup.

3. Find the generated installer in:

   ```text
   output\DakaraWeighbridgeInstaller.exe
   ```

The installer currently sets install ID and installed-date registry values. License activation values must be supplied separately through the application's registry licensing mechanism or a valid activation workflow.

## Licensing and Registry

The license implementation reads license data from:

```text
HKEY_CURRENT_USER\SOFTWARE\Dakara\Weighbridge
```

It validates:

- `License`
- `Signature`
- `InstallId`

The hardware ID is based on the CPU processor ID and BIOS serial number. The license is then checked against the generated installation ID and an RSA signature.

Do not remove or replace licensing checks in a production build. The license format and public key are security-related configuration and must be treated as sensitive.

## Serial Device Setup

1. Sign in as a **Technician/Engineer**.
2. Open the weighing-device or hardware configuration section.
3. Scan for available COM ports.
4. Select the indicator and configure baud rate, parity, data bits, and stop bits.
5. Set parsing/delimiter values for the connected device.
6. Save and connect.
7. Confirm that live weight values appear in the transaction or monitoring view.

For CAS and GST-9800 indicators, the parser can process frames ending with `g`. Custom indicators can use the configured parsing and second parsing codes.

## Typical Workflow

1. Activate the application if required.
2. Sign in with an account assigned to a supported role.
3. Operator or authorized role enters vehicle, supplier, customer, product, and transaction details.
4. Capture weight values from the weighing indicator.
5. Review gross, tare, netto, and calculated total values.
6. Save as draft or finalize the transaction.
7. Print or preview the weighing slip/document.
8. Supervisor or manager reviews reports and master data.
9. Technician maintains serial devices, company branding, and application configuration.

## Test and Analysis

No dedicated test directory is currently present in the repository. Run static analysis and the existing Flutter test runner before a release:

```powershell
flutter analyze
flutter test
```

`flutter test` will report success only if tests are added; an empty test suite is not a substitute for feature-level verification.

Recommended manual verification covers:

- Login for every role
- License activation and non-activated behavior
- Database creation and upgrade
- Draft and finalized transaction creation
- Serial COM-port connection and weight parsing
- PDF/print preview
- Report filtering
- Excel/export operations
- Company logo and configuration updates
- Token request, approval, expiry, and usage
- Light/dark themes and English/Indonesian localization

## Git Workflow

The repository's existing contribution guidance recommends:

- Pull from `master` before starting work.
- Push completed work to a personal feature branch.
- Leave descriptive comments for important changes to aid handover.
- Use Todo Tree or a similar comment-tracking workflow for `TODO` and handoff notes.

Example:

```powershell
git switch master
git pull origin master
git switch -c feature/your-change
git add .
git commit -m "Add: describe the change"
git push -u origin feature/your-change
```

## Troubleshooting

### No COM port is detected

- Verify the USB/RS232 adapter is installed.
- Check Device Manager for an available COM port.
- Confirm the indicator uses the configured baud/parity/bit settings.
- Test the port in a Windows serial terminal.

### Weight values do not appear

- Confirm the selected port is open.
- Review the configured indicator and parsing delimiter values.
- Check whether the indicator frame is ending with `g` or another configured character.
- Inspect the serial terminal data in the Technician view.

### Application remains in non-activated mode

- Verify that `License`, `Signature`, and `InstallId` exist in the registry.
- Confirm the license signature matches the embedded public key.
- Confirm the license contains the installation ID generated for the current machine.
- Review whether hardware CPU/BIOS values have changed.

### Database or configuration access fails

- Run the application with normal installation permissions.
- Verify `C:\ProgramData\Daprin` can be created and written.
- Check that the application documents directory is writable.
- Inspect `config.json` for valid JSON and `daprin.db` for database integrity.

### Installer executable is missing

```powershell
flutter clean
flutter pub get
flutter build windows --release
```

Then rebuild `installer.iss` in Inno Setup.
