@extends('admin.admin_master')
@section('admin')

    <main class="content">
        <!-- Counters -->
        <section class="cards">
            <div class="card stat bookings" data-target="286">
                <div class="stat__icon"><i class="fa fa-calendar-check"></i></div>
                <div>
                <div class="stat__title">New Bookings (Today)</div>
                <div class="stat__value">0</div>
                <div class="stat__delta up">+5.4%</div>
                </div>
            </div>

            <div class="card stat providers" data-target="1248">
                <div class="stat__icon"><i class="fa fa-user-tie"></i></div>
                <div>
                <div class="stat__title">Active Providers</div>
                <div class="stat__value">0</div>
                <div class="stat__delta up">+1.8%</div>
                </div>
            </div>

            <div class="card stat jobs" data-target="932">
                <div class="stat__icon"><i class="fa fa-briefcase"></i></div>
                <div>
                <div class="stat__title">Jobs Completed</div>
                <div class="stat__value">0</div>
                <div class="stat__delta up">+3.1%</div>
                </div>
            </div>

            <div class="card stat payouts" data-target="28">
                <div class="stat__icon"><i class="fa fa-wallet"></i></div>
                <div>
                <div class="stat__title">Pending Payouts</div>
                <div class="stat__value">0</div>
                <div class="stat__delta down">-0.9%</div>
                </div>
            </div>
        </section>

        <!-- Charts -->
        <section class="grid charts-grid">
            <div class="card chart-card">
                <div class="card__header">
                <h3>Bookings (Last 7 Days)</h3>
                <div class="chart-toolbar">
                    <button class="chip active">7d</button>
                    <button class="chip">30d</button>
                    <button class="chip">90d</button>
                </div>
                </div>
                <div class="chart-body">
                <canvas id="bookingsChart"></canvas>
                </div>
            </div>

            <div class="card chart-card">
                <div class="card__header">
                <h3>Top Service Categories</h3>
                <div class="chart-toolbar">
                    <button class="chip active">This Week</button>
                </div>
                </div>
                <div class="chart-body">
                <canvas id="categoryChart"></canvas>
                </div>
            </div>
        </section>

        <!-- Table + Activity -->
        <section class="grid grid--two">
            <div class="card table-card">
            <div class="card__header">
                <h3>Recent Bookings</h3>
                <a href="#" class="link">View all</a>
            </div>
            <div class="table-responsive">
                <table class="table">
                <thead>
                    <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Service</th>
                    <th>Provider</th>
                    <th>Status</th>
                    <th>Amount</th>
                    <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                    <td>#BK-21987</td>
                    <td>Aarav Mehta</td>
                    <td>AC Repair</td>
                    <td>Vikas Kumar</td>
                    <td><span class="badge success">Completed</span></td>
                    <td>₹1,299</td>
                    <td>22 Sep 2025</td>
                    </tr>
                    <tr>
                    <td>#BK-21986</td>
                    <td>Ananya Sharma</td>
                    <td>Home Cleaning</td>
                    <td>Pooja Singh</td>
                    <td><span class="badge warning">Scheduled</span></td>
                    <td>₹2,499</td>
                    <td>22 Sep 2025</td>
                    </tr>
                    <tr>
                    <td>#BK-21985</td>
                    <td>Rohit Verma</td>
                    <td>Plumbing</td>
                    <td>Ramesh Yadav</td>
                    <td><span class="badge danger">Cancelled</span></td>
                    <td>₹0</td>
                    <td>21 Sep 2025</td>
                    </tr>
                </tbody>
                </table>
            </div>
            </div>

            <div class="card">
            <div class="card__header">
                <h3>Recent Activity</h3>
            </div>
            <ul class="timeline">
                <li><span class="dot"></span><div>New provider <b>Neha Gupta</b> approved — <time>5m ago</time></div></li>
                <li><span class="dot"></span><div>Booking <b>#BK-21987</b> marked as <b>Completed</b> — <time>25m ago</time></div></li>
                <li><span class="dot"></span><div>Customer left a <b>5★ review</b> for <b>AC Repair</b> — <time>1h ago</time></div></li>
                <li><span class="dot"></span><div>Payout batch <b>#P-1012</b> processed — <time>3h ago</time></div></li>
            </ul>
            </div>
        </section>

        <!-- Quick Actions -->
        <section class="cards">
            <div class="card">
            <div class="card__header"><h3>Quick Actions</h3></div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <a class="link" href="#">Create Booking</a>
                <a class="link" href="#">Add Provider</a>
                <a class="link" href="#">Create Coupon</a>
                <a class="link" href="#">Assign Service Area</a>
                <a class="link" href="#">Respond to Ticket</a>
            </div>
            </div>
        </section>
    </main>

@endsection